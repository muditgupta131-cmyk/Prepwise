import React from 'react';

// QuestionCard: one question with clickable A–D options (Stitch "Interactive Quiz Practice" card)
function QuestionCard({ question, questionNumber, totalQuestions, selectedOption, onOptionSelect }) {
  if (!question) return null;

  return (
    <div className="relative bg-surface rounded-lg p-space-lg md:p-space-xl shadow-[-8px_-8px_20px_rgb(var(--hl)/calc(0.95*var(--hl-a))),8px_8px_22px_rgb(var(--sh)/0.75)] overflow-hidden">
      <div className="absolute -top-24 -right-24 w-52 h-52 bg-primary-container/10 rounded-full blur-2xl pointer-events-none"></div>
      <div className="flex flex-wrap items-center justify-between gap-space-sm mb-space-md">
        <span className="inline-flex items-center gap-1 px-space-md py-1 rounded-full bg-surface-container-low text-secondary font-label-md text-label-md shadow-[-2px_-2px_6px_rgb(var(--hl)/calc(0.9*var(--hl-a))),2px_2px_6px_rgb(var(--sh)/0.6)]">
          <span className="material-symbols-outlined text-[16px]">quiz</span>
          Question {questionNumber} of {totalQuestions}
        </span>
      </div>

      <h2 className="mb-space-lg font-headline-md text-headline-md text-on-surface font-bold leading-snug">{question.question}</h2>

      <div aria-label="Multiple choice answers" className="flex flex-col gap-space-md" role="radiogroup">
        {question.options.map((option, index) => {
          const letter = String.fromCharCode(65 + index);
          const isSelected = selectedOption === option;
          return (
            <label
              key={index}
              className={
                isSelected
                  ? 'group relative flex items-start gap-space-md p-space-md md:p-space-lg rounded bg-surface-container-low cursor-pointer transition-all shadow-[inset_4px_4px_8px_rgba(16,185,129,0.25),inset_-4px_-4px_8px_rgb(var(--hl)/calc(0.95*var(--hl-a)))] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-secondary'
                  : 'group relative flex items-start gap-space-md p-space-md md:p-space-lg rounded bg-surface hover:bg-surface-bright cursor-pointer transition-all shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)] hover:shadow-[-8px_-8px_18px_rgb(var(--hl)/calc(1*var(--hl-a))),8px_10px_22px_rgb(var(--sh)/0.85)] hover:-translate-y-0.5 active:shadow-[inset_3px_3px_6px_rgb(var(--sh)/0.7),inset_-3px_-3px_6px_rgb(var(--hl)/calc(0.9*var(--hl-a)))] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-secondary'
              }
            >
              <input
                className="sr-only"
                name={`question-${questionNumber}`}
                type="radio"
                value={option}
                checked={isSelected}
                onChange={() => onOptionSelect(option)}
              />
              {isSelected ? (
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center shadow-[-2px_-2px_6px_rgb(var(--hl)/calc(0.9*var(--hl-a))),2px_4px_8px_rgba(16,185,129,0.5)]">
                  <span className="material-symbols-outlined text-[20px] font-extrabold">check</span>
                </div>
              ) : (
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center shadow-[inset_2px_2px_5px_rgb(var(--sh)/0.8),inset_-2px_-2px_5px_rgb(var(--hl)/calc(0.9*var(--hl-a)))] group-hover:bg-surface-variant transition-colors">
                  <span className="w-3 h-3 rounded-full bg-transparent group-hover:bg-outline-variant transition-all"></span>
                </div>
              )}
              <div className="flex flex-col gap-0.5">
                {isSelected ? (
                  <div className="flex items-center gap-space-xs">
                    <span className="font-headline-sm text-headline-sm text-primary font-extrabold">{letter}</span>
                    <span className="font-label-sm text-label-sm text-primary-container font-extrabold uppercase tracking-wide">Selected Answer</span>
                  </div>
                ) : (
                  <span className="font-headline-sm text-headline-sm text-on-surface-variant font-bold">{letter}</span>
                )}
                <p className={isSelected ? 'font-body-lg text-body-lg text-on-surface font-semibold leading-relaxed' : 'font-body-md text-body-md text-on-surface leading-relaxed'}>
                  {option}
                </p>
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export default QuestionCard;
