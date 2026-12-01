import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { submitQuiz } from '../store/quizSlice';
import QuestionCard from '../components/QuestionCard';
import { recordQuiz } from '../data/quizHistory';

// Shared Stitch clay shadows (colors are CSS vars so dark mode works)
const CLAY_SM = 'shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_3px_8px_rgb(var(--sh)/0.6)]';
const CLAY_MD = 'shadow-[-4px_-4px_10px_rgb(var(--hl)/calc(0.9*var(--hl-a))),4px_4px_10px_rgb(var(--sh)/0.7)]';
const PRESS = 'active:shadow-[inset_2px_2px_5px_rgb(var(--sh)/0.7),inset_-2px_-2px_5px_rgb(var(--hl)/calc(0.9*var(--hl-a)))]';
const INSET = 'shadow-[inset_2px_2px_5px_rgb(var(--sh)/0.7),inset_-2px_-2px_5px_rgb(var(--hl)/calc(0.9*var(--hl-a)))]';

const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

// Quiz page, ported from the Stitch "Interactive Quiz Practice" screen (one question at a time)
function Quiz() {
  const questions = useSelector((state) => state.quiz.questions);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [showConfirm, setShowConfirm] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!showConfirm) return;
    const onKey = (e) => e.key === 'Escape' && setShowConfirm(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showConfirm]);

  // No questions (direct URL access): point the user to the generator
  if (!questions || questions.length === 0) {
    return (
      <div className={`stitch max-w-xl mx-auto bg-surface rounded-lg p-space-xl ${CLAY_MD} flex flex-col items-center text-center gap-space-md`}>
        <span className="material-symbols-outlined text-[40px] text-secondary">quiz</span>
        <h1 className="font-headline-md text-headline-md text-on-surface font-extrabold">No Active Quiz Found</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">Please upload a study document first to generate questions.</p>
        <button
          type="button"
          onClick={() => navigate('/generate')}
          className="px-space-xl py-3 rounded-full bg-primary-container text-on-primary-container font-label-lg text-label-lg font-extrabold shadow-[-4px_-4px_12px_rgb(var(--hl)/calc(0.9*var(--hl-a))),4px_8px_16px_rgba(16,185,129,0.45)] active:translate-y-1 transition-all"
        >
          Go to Generate Quiz
        </button>
      </div>
    );
  }

  const total = questions.length;
  const question = questions[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;
  const answeredCount = Object.keys(selectedAnswers).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;
  const remaining = total - answeredCount;
  const percent = Math.round((answeredCount / total) * 100);

  const choose = (option) => setSelectedAnswers({ ...selectedAnswers, [currentIndex]: option });
  const goNext = () => !isLast && setCurrentIndex(currentIndex + 1);
  const toggleFlag = () => setFlagged({ ...flagged, [currentIndex]: !flagged[currentIndex] });

  // Score is calculated in the reducer
  const handleSubmitQuiz = () => {
    dispatch(submitQuiz(selectedAnswers));
    recordQuiz(questions.filter((q, i) => selectedAnswers[i] === q.answer).length, total);
    navigate('/result');
  };

  const pillClass = (i) => {
    if (i === currentIndex)
      return 'relative w-11 h-11 rounded-full bg-secondary-fixed text-on-secondary-fixed flex flex-col items-center justify-center font-label-md text-label-md font-extrabold shadow-[-4px_-4px_10px_rgb(var(--hl)/calc(1*var(--hl-a))),4px_4px_12px_rgba(96,99,238,0.4)]';
    if (flagged[i])
      return 'relative w-11 h-11 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex flex-col items-center justify-center font-label-md text-label-md font-extrabold shadow-[-3px_-3px_7px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_3px_7px_rgb(var(--sh)/0.7)]';
    if (selectedAnswers[i] !== undefined)
      return 'relative w-11 h-11 rounded-full bg-surface flex flex-col items-center justify-center font-label-md text-label-md text-on-surface shadow-[-3px_-3px_7px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_3px_7px_rgb(var(--sh)/0.7)] active:shadow-[inset_2px_2px_4px_rgb(var(--sh)/0.7)] transition-all';
    return `w-11 h-11 rounded-full bg-surface-container-low text-on-surface-variant flex items-center justify-center font-label-md text-label-md ${INSET} hover:text-on-surface transition-colors`;
  };

  const pillLabel = (i) =>
    `Go to Question ${i + 1}, ${i === currentIndex ? 'current' : flagged[i] ? 'flagged for review' : selectedAnswers[i] !== undefined ? 'answered' : 'unanswered'}`;

  return (
    <div className="stitch flex flex-col w-full">
      <div className="w-full flex flex-col gap-space-lg max-w-[1180px] mx-auto pb-space-xl">
        {/* Top HUD */}
        <section className="w-full bg-surface-container-low rounded-lg p-space-md md:p-space-lg shadow-[-6px_-6px_16px_rgb(var(--hl)/calc(0.95*var(--hl-a))),6px_6px_18px_rgb(var(--sh)/0.7)] flex flex-col lg:flex-row items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-md w-full lg:w-auto">
            <Link
              to="/subjects"
              aria-label="Back to Subjects"
              className={`w-11 h-11 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:text-primary ${CLAY_SM} ${PRESS} transition-all`}
            >
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            </Link>
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase">Practice Session</span>
              <h1 className="font-headline-sm text-headline-sm text-on-surface font-extrabold tracking-tight">Practice Quiz</h1>
            </div>
          </div>

          <div className="flex flex-col items-center gap-1.5 w-full lg:w-80">
            <div className="flex items-center justify-between w-full font-label-md text-label-md text-on-surface-variant">
              <span className="font-bold text-on-surface">
                Question <span className="text-secondary font-extrabold text-[15px]">{currentIndex + 1}</span> of {total}
              </span>
              <span className="font-bold text-primary">{percent}% Answered</span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Questions answered"
              className="w-full h-3.5 bg-surface-container-highest rounded-full p-0.5 shadow-[inset_2px_2px_4px_rgb(var(--sh)/0.8),inset_-2px_-2px_4px_rgb(var(--hl)/calc(0.9*var(--hl-a)))]"
            >
              <div
                className="h-full bg-gradient-to-r from-primary-container via-secondary-container to-secondary rounded-full relative transition-all duration-500 shadow-[0_1px_4px_rgba(16,185,129,0.4)]"
                style={{ width: `${percent}%` }}
              >
                <div className="absolute inset-x-1 top-0 h-[1.5px] bg-white/60 rounded-full"></div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-space-sm w-full lg:w-auto">
            <div className={`flex items-center gap-space-xs bg-surface px-space-md py-1.5 rounded-full ${CLAY_MD}`} title="Time spent on this quiz">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                  <path className="text-surface-container-highest" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3.5"></path>
                  <path className="text-secondary-container transition-all duration-1000" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray={`${((elapsed % 60) / 60) * 100}, 100`} strokeLinecap="round" strokeWidth="3.5"></path>
                </svg>
                <span className="material-symbols-outlined absolute text-[14px] text-secondary">timer</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant leading-none">Time</span>
                <span className="font-label-md text-label-md text-on-surface font-extrabold font-mono tracking-tight leading-snug">{formatTime(elapsed)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={toggleFlag}
              aria-pressed={!!flagged[currentIndex]}
              className={`group flex items-center gap-space-xs px-space-md py-2 rounded-full bg-surface text-on-surface hover:text-tertiary-container ${CLAY_MD} ${PRESS} transition-all`}
            >
              <span className="material-symbols-outlined text-[18px] text-tertiary-container group-hover:scale-110 transition-transform" style={flagged[currentIndex] ? { fontVariationSettings: "'FILL' 1" } : undefined}>flag</span>
              <span className="font-label-md text-label-md">{flagged[currentIndex] ? 'Flagged' : 'Flag for review'}</span>
            </button>
          </div>
        </section>

        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
          {/* Question card + controls */}
          <div className="lg:col-span-8 flex flex-col gap-space-lg">
            <QuestionCard
              question={question}
              questionNumber={currentIndex + 1}
              totalQuestions={total}
              selectedOption={selectedAnswers[currentIndex] || null}
              onOptionSelect={choose}
            />

            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-xs">
              <button
                type="button"
                onClick={() => setCurrentIndex(currentIndex - 1)}
                disabled={isFirst}
                className={`w-full sm:w-auto px-space-lg py-3 rounded-full bg-surface text-on-surface font-label-lg text-label-lg ${CLAY_MD} hover:-translate-y-0.5 active:translate-y-0.5 ${PRESS} transition-all flex items-center justify-center gap-space-xs disabled:opacity-50 disabled:pointer-events-none`}
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                Previous Question
              </button>
              <div className="flex items-center gap-space-sm w-full sm:w-auto justify-end">
                {!isLast && (
                  <button
                    type="button"
                    onClick={goNext}
                    className={`flex-1 sm:flex-initial px-space-md py-3 rounded-full bg-surface text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg ${CLAY_SM} ${PRESS} transition-all text-center`}
                  >
                    Skip for Now
                  </button>
                )}
                <button
                  type="button"
                  onClick={isLast ? () => setShowConfirm(true) : goNext}
                  className="flex-1 sm:flex-initial px-space-xl py-3 rounded-full bg-primary-container text-on-primary-container font-label-lg text-label-lg font-extrabold shadow-[-4px_-4px_12px_rgb(var(--hl)/calc(0.9*var(--hl-a))),4px_8px_16px_rgba(16,185,129,0.45)] hover:-translate-y-0.5 active:translate-y-1 active:shadow-[inset_0_3px_5px_rgba(0,66,43,0.3)] transition-all flex items-center justify-center gap-space-xs"
                >
                  <span>{isLast ? 'Finish Quiz' : 'Save & Next'}</span>
                  <span className="material-symbols-outlined text-[20px]">{isLast ? 'grading' : 'arrow_forward'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar: question matrix + submit */}
          <aside className="lg:col-span-4 flex flex-col gap-space-lg">
            <div className="w-full bg-surface rounded-lg p-space-md md:p-space-lg shadow-[-6px_-6px_16px_rgb(var(--hl)/calc(0.95*var(--hl-a))),6px_6px_18px_rgb(var(--sh)/0.7)] flex flex-col gap-space-md">
              <div className="flex items-center justify-between pb-space-xs">
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-[20px] text-secondary">grid_view</span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface font-extrabold text-[18px]">Question Matrix</h2>
                </div>
                <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface font-bold">{total} Total</span>
              </div>
              <div className="grid grid-cols-5 gap-space-sm justify-items-center py-space-xs">
                {questions.map((_, i) => (
                  <button key={i} type="button" onClick={() => setCurrentIndex(i)} aria-label={pillLabel(i)} aria-current={i === currentIndex ? 'step' : undefined} className={pillClass(i)}>
                    <span className={i === currentIndex ? 'text-[15px] font-black text-secondary' : 'font-extrabold'}>{i + 1}</span>
                    {i === currentIndex && <span className="absolute -inset-1 rounded-full bg-secondary/20 animate-ping pointer-events-none motion-reduce:hidden"></span>}
                    {i !== currentIndex && flagged[i] && <span className="material-symbols-outlined text-[12px] text-tertiary absolute -top-1 -right-1 leading-none font-bold">flag</span>}
                    {i !== currentIndex && !flagged[i] && selectedAnswers[i] !== undefined && (
                      <span className="absolute bottom-1 w-2 h-2 rounded-full bg-primary-container shadow-[0_0_6px_rgba(16,185,129,0.8)]"></span>
                    )}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-space-xs pt-space-xs text-on-surface-variant font-label-sm text-label-sm">
                <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-primary-container"></span><span>Answered ({answeredCount})</span></div>
                <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-secondary"></span><span>Current (1)</span></div>
                <div className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[14px] text-tertiary-container">flag</span><span>Flagged ({flaggedCount})</span></div>
                <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-surface-container-highest"></span><span>Remaining ({remaining})</span></div>
              </div>
            </div>

            <div className="w-full bg-surface-container-low rounded-lg p-space-md shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)] flex flex-col gap-space-sm items-center text-center">
              <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[18px] text-secondary">task_alt</span>
                <span>Answers are kept while you move between questions</span>
              </div>
              <button
                type="button"
                onClick={() => setShowConfirm(true)}
                className="w-full py-3 px-space-lg rounded-full bg-secondary text-on-secondary font-label-lg text-label-lg font-bold shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_6px_14px_rgba(70,72,212,0.45)] hover:-translate-y-0.5 active:translate-y-1 active:shadow-[inset_0_2px_5px_rgba(0,0,0,0.3)] transition-all flex items-center justify-center gap-space-xs"
              >
                <span className="material-symbols-outlined text-[20px]">grading</span>
                <span>Finish &amp; Submit Quiz</span>
              </button>
            </div>
          </aside>
        </div>
      </div>

      {/* Confirmation modal */}
      {showConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/30 backdrop-blur-md px-gutter-mobile"
          onClick={(e) => e.target === e.currentTarget && setShowConfirm(false)}
        >
          <div role="dialog" aria-modal="true" aria-labelledby="submit-title" className="w-full max-w-md bg-surface rounded-lg p-space-lg md:p-space-xl shadow-[-10px_-10px_25px_rgb(var(--hl)/calc(1*var(--hl-a))),12px_14px_30px_rgba(11,28,48,0.25)] flex flex-col gap-space-md">
            <div className={`w-14 h-14 rounded-full bg-secondary-fixed mx-auto flex items-center justify-center ${CLAY_MD}`}>
              <span className="material-symbols-outlined text-[28px] text-secondary">send</span>
            </div>
            <div className="text-center flex flex-col gap-1">
              <h3 id="submit-title" className="font-headline-sm text-headline-sm text-on-surface font-extrabold">Ready to lock it in?</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {remaining > 0 || flaggedCount > 0 ? (
                  <>
                    You still have <strong className="text-tertiary">{remaining} unanswered</strong> and <strong className="text-tertiary-container">{flaggedCount} flagged</strong> {flaggedCount === 1 ? 'question' : 'questions'}.
                  </>
                ) : (
                  'All questions answered. Submit to see your score.'
                )}
              </p>
            </div>
            <div className="bg-surface-container-low rounded p-space-sm flex items-center justify-around font-label-md text-label-md text-on-surface shadow-[inset_2px_2px_5px_rgb(var(--sh)/0.6)]">
              <div className="text-center"><span className="block text-primary font-extrabold text-[18px]">{answeredCount}</span><span className="text-on-surface-variant font-medium text-label-sm">Answered</span></div>
              <div className="h-6 w-px bg-outline-variant"></div>
              <div className="text-center"><span className="block text-tertiary font-extrabold text-[18px]">{flaggedCount}</span><span className="text-on-surface-variant font-medium text-label-sm">Flagged</span></div>
              <div className="h-6 w-px bg-outline-variant"></div>
              <div className="text-center"><span className="block text-secondary font-extrabold text-[18px]">{remaining}</span><span className="text-on-surface-variant font-medium text-label-sm">Leftover</span></div>
            </div>
            <div className="flex items-center gap-space-sm pt-space-xs">
              <button
                type="button"
                autoFocus
                onClick={() => setShowConfirm(false)}
                className={`flex-1 py-3 rounded-full bg-surface text-on-surface font-label-md text-label-md ${CLAY_SM} active:shadow-[inset_2px_2px_4px_rgb(var(--sh)/0.7)] transition-all`}
              >
                Keep Practicing
              </button>
              <button
                type="button"
                onClick={handleSubmitQuiz}
                className="flex-1 py-3 rounded-full bg-primary-container text-on-primary-container text-center font-label-md text-label-md font-extrabold shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_5px_12px_rgba(16,185,129,0.5)] active:translate-y-0.5 transition-all"
              >
                Confirm &amp; Grade
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Quiz;
