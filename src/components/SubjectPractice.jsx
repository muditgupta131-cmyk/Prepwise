import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { subjectQuizzes } from '../data/subjectQuizzes';

const subjectKeys = Object.keys(subjectQuizzes);
const totalQuestions = subjectKeys.reduce((n, k) => n + subjectQuizzes[k].questions.length, 0);

// "Practice Data Structures, Functions, and Control Flow." -> ["Data Structures", "Functions", "Control Flow"]
const topicsOf = (s) =>
  s.description.replace(/^[A-Z][a-z]+ /, '').replace(/\.$/, '').split(/,\s*(?:and\s+)?|\s+and\s+/).filter(Boolean);

// Subject Library (Stitch "Subjects & Practice Modules" screen): search + subject cards
function SubjectPractice() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const openSubject = (key) => navigate(`/subjects/${key}`);

  const q = query.trim().toLowerCase();
  const visibleKeys = subjectKeys.filter((k) =>
    `${subjectQuizzes[k].title} ${subjectQuizzes[k].category} ${subjectQuizzes[k].description}`.toLowerCase().includes(q)
  );

  return (
<div className="stitch flex flex-col w-full">
{/* Search, Stats & Filter Controls Header */}
<section className="flex flex-col gap-space-lg mb-space-xl">
<div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs text-primary font-label-md text-label-md uppercase tracking-wider mb-1">
<span className="w-2 h-2 rounded-full bg-primary-container animate-ping"></span>
          Practice Library
        </div>
<h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">Select a Subject to Practice</h1>
<p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mt-1">
          Choose a subject to start an instant practice quiz built from ready-made MCQs.
        </p>
</div>
{/* Quick Stats Pill Container (Tactile Clay Inset/Elevated Combo) */}
<div className="flex items-center gap-space-md self-start lg:self-auto bg-surface-container-low px-space-md py-space-sm rounded-lg shadow-[-4px_-4px_10px_rgb(var(--hl)/calc(0.9*var(--hl-a))),4px_4px_12px_rgb(var(--sh)/0.7)]">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary-container text-[20px]">bolt</span>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-on-surface-variant">Subjects</span>
<span className="font-headline-sm text-headline-sm text-on-surface font-extrabold leading-none">{subjectKeys.length}</span>
</div>
</div>
<div className="w-[1px] h-8 bg-surface-variant"></div>
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary text-[20px]">psychology</span>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-on-surface-variant">Questions</span>
<span className="font-headline-sm text-headline-sm text-on-surface font-extrabold leading-none">{totalQuestions}</span>
</div>
</div>
</div>
</div>
{/* Search Input & Interactive Filter Horizon */}
<div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-space-md pt-2">
{/* Inset Neumorphic Search Bar */}
<div className="relative flex-1 max-w-xl">
<span className="material-symbols-outlined absolute left-space-md top-1/2 -translate-y-1/2 text-outline text-[22px] pointer-events-none">search</span>
<input className="w-full pl-12 pr-space-md py-3.5 rounded-lg bg-surface-container-low font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none shadow-[inset_3px_3px_7px_rgb(var(--sh)/0.65),inset_-3px_-3px_7px_rgb(var(--hl)/calc(0.9*var(--hl-a)))] transition-all" id="subject-search-input" aria-label="Search subjects" placeholder="Filter subjects or topics..." type="search" value={query} onChange={(e) => setQuery(e.target.value)}/>
</div>
</div>
</section>
{/* Main Catalog Grid */}
<section className="grid grid-cols-1 md:grid-cols-2 gap-space-lg mb-space-xl">
{visibleKeys.map((key) => {
const s = subjectQuizzes[key];
return (
<div key={key} onClick={() => openSubject(key)} className="group flex flex-col justify-between p-space-lg rounded-lg bg-surface shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)] hover:shadow-[-8px_-8px_20px_rgb(var(--hl)/calc(1.0*var(--hl-a))),8px_12px_24px_rgb(var(--sh)/0.85)] hover:-translate-y-0.5 transition-all cursor-pointer">
<div>
<div className="flex items-start justify-between gap-space-md mb-space-md">
<div className="flex items-center gap-space-md">
{/* Tactile Glowing Icon Badge */}
<div className="w-14 h-14 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_3px_8px_rgb(var(--sh)/0.6)]">
<span className="text-[26px]">{s.icon}</span>
</div>
<div>
<span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">{s.category}</span>
<h2 className="font-headline-md text-headline-md text-on-surface font-extrabold group-hover:text-secondary transition-colors">{s.title}</h2>
</div>
</div>
</div>
{/* Metric Badges & Module Pills */}
<div className="flex flex-wrap items-center gap-space-xs mb-space-md">
<span className="px-space-sm py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm shadow-[inset_1px_1px_3px_rgb(var(--sh)/0.6),inset_-1px_-1px_3px_rgb(var(--hl)/calc(0.8*var(--hl-a)))]">{s.questions.length} Questions</span>
<span className="px-space-sm py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">Instant Practice Quiz</span>
</div>
{/* Concept Pill Strip */}
<div className="flex flex-wrap gap-1.5 mb-space-lg text-on-surface-variant font-body-sm text-body-sm">
{topicsOf(s).map((topic) => (
<span key={topic} className="bg-surface-container-lowest px-2.5 py-1 rounded-md text-[12px] shadow-sm">{topic}</span>
))}
</div>
</div>
{/* Footer: Mastery bar & Action button */}
<div className="pt-space-sm">
<div className="flex items-center justify-end pt-1">
{/* Tactile Primary Action Button */}
<button onClick={(e) => { e.stopPropagation(); openSubject(key); }} className="px-space-lg py-2.5 rounded-full bg-primary-container text-on-primary font-label-md text-label-md flex items-center gap-space-xs shadow-[0_5px_0_#005236,-3px_-3px_8px_rgb(var(--hl)/calc(0.8*var(--hl-a))),3px_3px_10px_rgba(16,185,129,0.35)] active:translate-y-1 active:shadow-[0_1px_0_#005236,inset_0_2px_4px_rgba(0,0,0,0.2)] transition-all" type="button">
<span>Practice Now</span>
<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
</button>
</div>
</div>
</div>
);
})}
{visibleKeys.length === 0 && (
<p className="font-body-md text-body-md text-on-surface-variant">No subjects match "{query}".</p>
)}
</section>
</div>
  );
}

export default SubjectPractice;
