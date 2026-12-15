import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Button from '../components/Button';
import QuestionCard from '../components/QuestionCard';
import { submitQuiz } from '../store/quizSlice';
import { recordQuiz } from '../data/quizHistory';

// 75 -> "01:15"
const formatTime = (seconds) =>
  `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

// Quiz page: one question at a time. Only opens when a quiz exists (RequireQuiz in App.jsx).
function Quiz() {
  const questions = useSelector((state) => state.quiz.questions);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({}); // { questionIndex: chosenOption }
  const [flagged, setFlagged] = useState({}); // { questionIndex: true/false }
  const [showConfirm, setShowConfirm] = useState(false);
  const [seconds, setSeconds] = useState(0);

  // Timer: start on mount, clean up on unmount
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  // Close the modal with the Escape key
  useEffect(() => {
    if (!showConfirm) return;
    const onKey = (e) => e.key === 'Escape' && setShowConfirm(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showConfirm]);

  const total = questions.length;
  const isLast = current === total - 1;
  const answeredCount = Object.keys(answers).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;
  const remaining = total - answeredCount;
  const percent = Math.round((answeredCount / total) * 100);

  const choose = (option) => setAnswers({ ...answers, [current]: option });
  const toggleFlag = () => setFlagged({ ...flagged, [current]: !flagged[current] });
  const goNext = () => setCurrent(current + 1);

  const handleSubmit = () => {
    dispatch(submitQuiz(answers)); // the score is calculated in the Redux reducer
    recordQuiz(questions.filter((q, i) => answers[i] === q.answer).length, total, questions, answers);
    navigate('/result');
  };

  // CSS class for a question number in the matrix
  const pillClass = (i) => {
    if (i === current) return 'qpill current';
    if (flagged[i]) return 'qpill flagged';
    if (answers[i] !== undefined) return 'qpill answered';
    return 'qpill';
  };

  return (
    <div className="stack">
      {/* Top bar: title, progress, timer, flag */}
      <section className="card soft row between" style={{ gap: '1rem' }}>
        <div className="row">
          <Link to="/subjects" className="icon-btn" aria-label="Back to Subjects"><span className="icon">arrow_back</span></Link>
          <div>
            <span className="eyebrow text-indigo">Practice Session</span>
            <h1 className="h3">Practice Quiz</h1>
          </div>
        </div>

        <div className="stack-sm" style={{ flex: '1 1 240px', maxWidth: '20rem' }}>
          <div className="row between small">
            <strong>Question {current + 1} of {total}</strong>
            <span className="text-green">{percent}% Answered</span>
          </div>
          <div className="progress" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
            <div className="progress-bar" style={{ width: `${percent}%` }} />
          </div>
        </div>

        <div className="row">
          <span className="chip" title="Time spent on this quiz"><span className="icon text-indigo">timer</span> {formatTime(seconds)}</span>
          <button className="chip" onClick={toggleFlag} aria-pressed={!!flagged[current]}>
            <span className={`icon text-amber ${flagged[current] ? 'filled' : ''}`}>flag</span>
            {flagged[current] ? 'Flagged' : 'Flag for review'}
          </button>
        </div>
      </section>

      <div className="split-quiz">
        {/* Question + navigation */}
        <div className="stack">
          <QuestionCard
            question={questions[current]}
            number={current + 1}
            total={total}
            selected={answers[current]}
            onSelect={choose}
          />
          <div className="row between">
            <Button onClick={() => setCurrent(current - 1)} disabled={current === 0}>← Previous</Button>
            <div className="row">
              {!isLast && <Button onClick={goNext}>Skip for Now</Button>}
              <Button variant="primary" onClick={isLast ? () => setShowConfirm(true) : goNext}>
                {isLast ? 'Finish Quiz' : 'Save & Next →'}
              </Button>
            </div>
          </div>
        </div>

        {/* Sidebar: jump to any question */}
        <aside className="stack">
          <div className="card stack">
            <div className="row between">
              <h2 className="h3">Question Matrix</h2>
              <span className="chip flat">{total} Total</span>
            </div>
            <div className="matrix">
              {questions.map((q, i) => (
                <button key={i} className={pillClass(i)} onClick={() => setCurrent(i)} aria-label={`Go to question ${i + 1}`}>
                  {i + 1}
                </button>
              ))}
            </div>
            <div className="grid-2 small muted" style={{ gridTemplateColumns: '1fr 1fr', gap: '0.25rem' }}>
              <span>Answered ({answeredCount})</span>
              <span>Current (1)</span>
              <span>Flagged ({flaggedCount})</span>
              <span>Remaining ({remaining})</span>
            </div>
          </div>
          <div className="card soft stack-sm text-center">
            <p className="muted small">Answers are kept while you move between questions</p>
            <Button variant="secondary" className="btn-block" onClick={() => setShowConfirm(true)}>Finish &amp; Submit Quiz</Button>
          </div>
        </aside>
      </div>

      {/* Confirmation modal */}
      {showConfirm && (
        <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && setShowConfirm(false)}>
          <div className="card big modal stack text-center" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
            <span className="circle lg bg-indigo" style={{ margin: '0 auto' }}><span className="icon">send</span></span>
            <h3 id="confirm-title" className="subtitle">Ready to lock it in?</h3>
            <p className="muted">
              {remaining > 0 || flaggedCount > 0
                ? `You still have ${remaining} unanswered and ${flaggedCount} flagged questions.`
                : 'All questions answered. Submit to see your score.'}
            </p>
            <div className="well row" style={{ justifyContent: 'space-around' }}>
              <div><strong className="text-green">{answeredCount}</strong><div className="small muted">Answered</div></div>
              <div><strong className="text-amber">{flaggedCount}</strong><div className="small muted">Flagged</div></div>
              <div><strong className="text-indigo">{remaining}</strong><div className="small muted">Left</div></div>
            </div>
            <div className="row" style={{ flexWrap: 'nowrap' }}>
              <Button className="btn-block" autoFocus onClick={() => setShowConfirm(false)}>Keep Practicing</Button>
              <Button variant="primary" className="btn-block" onClick={handleSubmit}>Confirm &amp; Grade</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Quiz;
