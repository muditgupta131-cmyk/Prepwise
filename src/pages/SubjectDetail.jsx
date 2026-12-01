import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { subjectQuizzes } from '../data/subjectQuizzes';
import { startQuiz } from '../store/quizSlice';
import NotFound from './NotFound';

// Dynamic route /subjects/:subjectId — styled as the Stitch "featured subject" drawer
function SubjectDetail() {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const subject = subjectQuizzes[subjectId];

  if (!subject) return <NotFound />;

  const handleStart = () => {
    dispatch(startQuiz(subject.questions));
    navigate('/quiz');
  };

  return (
    <section className="stitch flex flex-col rounded-lg bg-surface p-space-lg md:p-space-xl shadow-[-8px_-8px_20px_rgb(var(--hl)/calc(0.95*var(--hl-a))),8px_10px_24px_rgb(var(--sh)/0.7)] relative overflow-hidden">
      <div aria-hidden="true" className="absolute -right-16 -top-16 opacity-5 pointer-events-none select-none text-[220px] font-black">
        {subject.icon}
      </div>

      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-lg pb-space-lg">
        <div className="flex items-start gap-space-md">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg bg-tertiary-fixed flex items-center justify-center text-[34px] md:text-[40px] shadow-[-4px_-4px_10px_rgb(var(--hl)/calc(0.9*var(--hl-a))),4px_4px_12px_rgb(var(--sh)/0.7)] shrink-0">
            {subject.icon}
          </div>
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-space-xs mb-1">
              <span className="px-space-sm py-0.5 rounded-full bg-secondary-fixed text-secondary font-label-sm text-label-sm font-bold">
                {subject.category}
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface font-extrabold tracking-tight">{subject.title}</h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl mt-1">{subject.description}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-space-sm w-full lg:w-auto shrink-0">
          <button
            type="button"
            onClick={handleStart}
            className="flex-1 lg:flex-none px-space-lg py-3 rounded-full bg-secondary text-on-secondary font-label-md text-label-md flex items-center justify-center gap-space-xs shadow-[0_5px_0_#2f2ebe,-3px_-3px_8px_rgb(var(--hl)/calc(0.8*var(--hl-a))),3px_3px_12px_rgba(70,72,212,0.4)] active:translate-y-1 active:shadow-[0_1px_0_#2f2ebe,inset_0_2px_4px_rgba(0,0,0,0.2)] transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">bolt</span>
            <span>Start {subject.questions.length}-Question Practice</span>
          </button>
          <Link
            to="/subjects"
            className="flex-1 lg:flex-none px-space-md py-3 rounded-full bg-surface-container-low text-on-surface font-label-md text-label-md flex items-center justify-center gap-space-xs shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_3px_8px_rgb(var(--sh)/0.7)] active:shadow-[inset_2px_2px_5px_rgb(var(--sh)/0.7),inset_-2px_-2px_5px_rgb(var(--hl)/calc(0.9*var(--hl-a)))] transition-all"
          >
            <span className="material-symbols-outlined text-[18px] text-tertiary">arrow_back</span>
            <span>Back to Library</span>
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-space-md mt-space-lg">
        <div className="flex items-center justify-between">
          <span className="font-headline-sm text-headline-sm text-on-surface font-bold">Questions in this set</span>
          <span className="font-label-sm text-label-sm text-on-surface-variant">{subject.questions.length} Qs Available</span>
        </div>
        {subject.questions.map((q, i) => (
          <div
            key={i}
            className="flex items-center gap-space-md p-space-md rounded-lg bg-surface-container-low shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.8*var(--hl-a))),3px_3px_8px_rgb(var(--sh)/0.6)]"
          >
            <div className="w-10 h-10 shrink-0 rounded-full bg-primary-fixed flex items-center justify-center text-primary font-extrabold text-[15px] shadow-sm">
              {String(i + 1).padStart(2, '0')}
            </div>
            <span className="font-body-md text-body-md text-on-surface">{q.question}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SubjectDetail;
