import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useExams } from '../context/ExamContext';
import { subjectQuizzes } from '../data/subjectQuizzes';
import { loadHistory, computeStats, daysUntil } from '../data/quizHistory';

const subjects = Object.entries(subjectQuizzes).map(([key, x]) => ({ key, ...x }));
const questionCount = subjects.reduce((n, x) => n + x.questions.length, 0);
const heroSubject = subjects[0];
const heroQ = heroSubject.questions[0];

// Home page, ported from the Stitch "Home & Landing" screen (design/stitch/prepwise-home-landing.html)
function Home() {
  const navigate = useNavigate();
  const [heroPick, setHeroPick] = useState(null);
  const { upcomingTests } = useExams();
  const { questions, userAnswers, submitted } = useSelector((state) => state.quiz);

  const stats = computeStats(loadHistory());
  const avgText = stats.avg === null ? '–' : `${stats.avg}%`;
  const nextExam = upcomingTests
    .map((t) => ({ ...t, days: daysUntil(t.date) }))
    .filter((t) => t.days >= 0)
    .sort((a, b) => a.days - b.days)[0];
  const lastQuiz = submitted
    ? { total: questions.length, mistakes: questions.filter((q, i) => userAnswers[i] !== q.answer).length }
    : null;

  return (
<div className="stitch flex flex-col w-full space-y-space-xl">
{/* Hero Section */}
<section className="relative w-full rounded-xl bg-surface-container-low p-space-lg md:p-space-xl shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)] overflow-hidden">
{/* Ambient Tactile Glows */}
<div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-secondary-fixed/50 blur-3xl pointer-events-none"></div>
<div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-primary-fixed/40 blur-3xl pointer-events-none"></div>
<div className="relative grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
{/* Left Column: Typography & Actions */}
<div className="lg:col-span-7 flex flex-col space-y-space-lg">
<div className="inline-flex items-center gap-space-xs self-start px-space-md py-1 rounded-full bg-surface shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_3px_8px_rgb(var(--sh)/0.6)]">
<span className="w-2.5 h-2.5 rounded-full bg-primary-container animate-pulse"></span>
<span className="font-label-sm text-label-sm text-primary font-extrabold uppercase tracking-wider">PrepWise AI</span>
<span className="text-outline-variant font-label-sm text-label-sm">•</span>
<span className="font-label-sm text-label-sm text-on-surface-variant font-medium">Powered by Google Gemini</span>
</div>
<h1 className="font-display-hero text-headline-lg md:text-display-hero text-on-surface tracking-tight leading-[1.08]">
          Turn messy lecture notes into <span className="text-secondary drop-shadow-[0_2px_12px_rgba(70,72,212,0.25)]">high-scoring quizzes</span> in seconds.
        </h1>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
          Upload lecture PDFs, text notes or photos of study sheets. PrepWise turns them into multiple-choice quizzes with an explanation for every answer.
        </p>
{/* CTA Cluster */}
<div className="flex flex-wrap items-center gap-space-md pt-space-xs">
{/* Primary Tactile Extruded Button */}
<button onClick={() => navigate('/generate')} className="w-full sm:w-auto justify-center group relative px-space-xl py-4 rounded-full bg-primary-container text-on-primary-container font-label-lg text-label-lg flex items-center gap-space-sm shadow-[0_6px_0_#005236,-4px_-4px_10px_rgb(var(--hl)/calc(0.9*var(--hl-a))),4px_8px_16px_rgba(16,185,129,0.35)] hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_2px_0_#005236,inset_0_2px_4px_rgba(0,0,0,0.2)] transition-all cursor-pointer" id="cta-generate-btn" type="button">
<span className="material-symbols-outlined text-[22px] group-hover:rotate-12 transition-transform">bolt</span>
<span>⚡ Generate a Quiz</span>
</button>
{/* Secondary Tactile Soft Button */}
<button onClick={() => navigate('/subjects')} className="w-full sm:w-auto justify-center px-space-lg py-4 rounded-full bg-surface text-on-surface font-label-lg text-label-lg flex items-center gap-space-sm shadow-[-4px_-4px_10px_rgb(var(--hl)/calc(0.9*var(--hl-a))),4px_4px_10px_rgb(var(--sh)/0.7)] hover:text-secondary active:shadow-[inset_3px_3px_6px_rgb(var(--sh)/0.6),inset_-3px_-3px_6px_rgb(var(--hl)/calc(0.85*var(--hl-a)))] transition-all cursor-pointer" type="button">
<span className="material-symbols-outlined text-[20px] text-secondary">menu_book</span>
<span>📚 Practice by Subject</span>
</button>
</div>
{/* Social Proof Micro-Bar */}
<div className="flex items-center gap-space-md pt-space-xs">
<div className="flex -space-x-3">
<div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center font-label-sm text-label-sm text-on-surface shadow-[-2px_-2px_4px_rgb(var(--hl)/calc(0.9*var(--hl-a))),2px_2px_4px_rgb(var(--sh)/0.7)] font-bold">{subjects[0].icon}</div>
<div className="w-9 h-9 rounded-full bg-secondary-fixed flex items-center justify-center font-label-sm text-label-sm text-on-secondary-fixed shadow-[-2px_-2px_4px_rgb(var(--hl)/calc(0.9*var(--hl-a))),2px_2px_4px_rgb(var(--sh)/0.7)] font-bold">{subjects[1].icon}</div>
<div className="w-9 h-9 rounded-full bg-primary-fixed flex items-center justify-center font-label-sm text-label-sm text-on-primary-fixed shadow-[-2px_-2px_4px_rgb(var(--hl)/calc(0.9*var(--hl-a))),2px_2px_4px_rgb(var(--sh)/0.7)] font-bold">{subjects[2].icon}</div>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            <span className="font-label-md text-label-md text-on-surface">{subjects.length} subjects</span> with {questionCount} ready-made questions, plus quizzes from your own notes.
          </p>
</div>
</div>
{/* Right Column: Tactile 3D Floating Hero Showcase */}
<div className="lg:col-span-5 relative flex items-center justify-center">
{/* Main Central Clay Card */}
<div className="relative w-full max-w-md rounded-lg bg-surface p-space-lg shadow-[-8px_-8px_20px_rgb(var(--hl)/calc(1.0*var(--hl-a))),8px_14px_28px_rgb(var(--sh)/0.85)] flex flex-col space-y-space-md transform hover:-translate-y-1 transition-all duration-300">
{/* Card Header HUD */}
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary shadow-[-2px_-2px_5px_rgb(var(--hl)/calc(0.9*var(--hl-a))),2px_2px_5px_rgb(var(--sh)/0.7)]">
<span className="material-symbols-outlined text-[18px]">psychology</span>
</span>
<div className="flex flex-col">
<span className="font-headline-sm text-headline-sm text-on-surface font-extrabold leading-none">{heroSubject.title}</span>
<span className="font-label-sm text-label-sm text-outline leading-tight mt-0.5">{heroSubject.category}</span>
</div>
</div>
<span className="shrink-0 whitespace-nowrap px-space-sm py-1 rounded-full bg-primary-container/20 text-primary font-label-sm text-label-sm font-bold flex items-center gap-1 shadow-[inset_1px_1px_3px_rgba(16,185,129,0.2)]">
<span className="material-symbols-outlined text-[14px]">quiz</span> {heroSubject.questions.length} Qs
            </span>
</div>
{/* Question Body Inside Inset Well */}
<div className="rounded bg-surface-container-low p-space-md shadow-[inset_3px_3px_6px_rgb(var(--sh)/0.6),inset_-3px_-3px_6px_rgb(var(--hl)/calc(0.9*var(--hl-a)))]">
<span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider block mb-1">Try one: Question 01/{String(heroSubject.questions.length).padStart(2, '0')}</span>
<p className="font-body-md text-body-md text-on-surface font-medium leading-snug">
              {heroQ.question}
            </p>
</div>
{/* Interactive Choice Options */}
<div className="flex flex-col space-y-space-xs" role="radiogroup" aria-label="Sample question answers">
{heroQ.options.map((option, idx) => {
const picked = heroPick === option;
return (
<button key={option} type="button" role="radio" aria-checked={picked} onClick={() => setHeroPick(option)} className={picked ? "group w-full text-left p-space-sm rounded bg-primary-container/15 flex items-center justify-between shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.95*var(--hl-a))),3px_3px_8px_rgba(16,185,129,0.3)] transition-all" : "group w-full text-left p-space-sm rounded bg-surface flex items-center justify-between shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.95*var(--hl-a))),3px_3px_8px_rgb(var(--sh)/0.65)] hover:shadow-[-4px_-4px_10px_rgb(var(--hl)/calc(1*var(--hl-a))),4px_6px_12px_rgb(var(--sh)/0.8)] transition-all"}>
<div className="flex items-center gap-space-sm">
<span className={picked ? "w-6 h-6 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-label-sm text-label-sm font-bold shadow-[0_2px_4px_rgba(0,0,0,0.15)]" : "w-6 h-6 rounded-full bg-surface-container flex items-center justify-center font-label-sm text-label-sm font-bold text-on-surface shadow-[inset_1px_1px_2px_rgb(var(--sh)/0.5)]"}>{String.fromCharCode(65 + idx)}</span>
<span className={`font-body-sm text-body-sm text-on-surface${picked ? ' font-semibold' : ''}`}>{option}</span>
</div>
{picked ? (
<span className="material-symbols-outlined text-[18px] text-primary" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
) : (
<span className="material-symbols-outlined text-[18px] text-outline-variant group-hover:text-primary">radio_button_unchecked</span>
)}
</button>
);
})}
</div>
{/* Bottom Micro-Progress */}
<div className="flex items-center justify-between pt-space-xs">
<span className="font-label-sm text-label-sm text-primary font-extrabold flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">{heroPick ? (heroPick === heroQ.answer ? 'check_circle' : 'cancel') : 'touch_app'}</span> {heroPick ? (heroPick === heroQ.answer ? 'Correct!' : `Answer: ${heroQ.answer}`) : 'Tap an answer'}
            </span>
<div className="w-28 h-2 rounded-full bg-surface-container shadow-[inset_2px_2px_4px_rgb(var(--sh)/0.7)] overflow-hidden">
<div style={{width: `${100 / heroSubject.questions.length}%`}} className="h-full bg-gradient-to-r from-primary-container to-secondary rounded-full"></div>
</div>
</div>
</div>
{/* Floating Badge 1: Top Right Streak Sparkle */}
<div className="absolute -top-4 -right-2 sm:-right-4 px-space-md py-space-xs rounded-full bg-surface/90 backdrop-blur-md shadow-[-4px_-4px_12px_rgb(var(--hl)/calc(0.95*var(--hl-a))),4px_8px_16px_rgb(var(--sh)/0.8)] flex items-center gap-space-xs animate-bounce" style={{animationDuration: '4s'}}>
<span className="text-tertiary font-headline-sm text-headline-sm">🔥</span>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-on-surface font-extrabold leading-tight">{stats.streak}-Day Streak</span>
<span className="font-label-sm text-label-sm text-tertiary-container leading-none font-bold">{stats.count} {stats.count === 1 ? 'quiz' : 'quizzes'} completed</span>
</div>
</div>
{/* Floating Badge 2: Bottom Left Accuracy Ring */}
<div className="absolute -bottom-4 -left-2 sm:-left-6 px-space-md py-space-sm rounded-lg bg-surface/95 backdrop-blur-md shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.95*var(--hl-a))),6px_10px_20px_rgb(var(--sh)/0.75)] flex items-center gap-space-sm">
<svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
<path className="text-surface-container stroke-current" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="3.5"></path>
<path className="text-primary-container stroke-current" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeDasharray={`${stats.avg ?? 0}, 100`} strokeLinecap="round" strokeWidth="3.5"></path>
</svg>
<div className="flex flex-col">
<span className="font-headline-sm text-headline-sm text-on-surface font-extrabold leading-none">{avgText}</span>
<span className="font-label-sm text-label-sm text-outline leading-tight mt-0.5">Average Score</span>
</div>
</div>
</div>
</div>
{/* Mini Preview Personal Live Stats Row */}
<div className="mt-space-xl pt-space-lg">
<div className="grid grid-cols-2 md:grid-cols-4 gap-space-md">
{/* Metric 1 */}
<div className="p-space-md rounded bg-surface shadow-[-4px_-4px_10px_rgb(var(--hl)/calc(0.9*var(--hl-a))),4px_4px_10px_rgb(var(--sh)/0.6)] flex flex-col items-start sm:flex-row sm:items-center gap-space-sm transition-transform hover:-translate-y-0.5">
<div className="w-12 h-12 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed shadow-[-2px_-2px_5px_rgb(var(--hl)/calc(0.8*var(--hl-a))),2px_2px_5px_rgb(var(--sh)/0.5)]">
<span className="material-symbols-outlined text-[24px]">local_fire_department</span>
</div>
<div className="flex flex-col min-w-0">
<span className="font-headline-md text-headline-sm sm:text-headline-md text-on-surface font-extrabold leading-tight">{stats.streak} {stats.streak === 1 ? 'Day' : 'Days'}</span>
<span className="font-label-sm text-label-sm text-outline leading-tight">Daily Quiz Streak</span>
</div>
</div>
{/* Metric 2 */}
<div className="p-space-md rounded bg-surface shadow-[-4px_-4px_10px_rgb(var(--hl)/calc(0.9*var(--hl-a))),4px_4px_10px_rgb(var(--sh)/0.6)] flex flex-col items-start sm:flex-row sm:items-center gap-space-sm transition-transform hover:-translate-y-0.5">
<div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed shadow-[-2px_-2px_5px_rgb(var(--hl)/calc(0.8*var(--hl-a))),2px_2px_5px_rgb(var(--sh)/0.5)]">
<span className="material-symbols-outlined text-[24px]">track_changes</span>
</div>
<div className="flex flex-col min-w-0">
<span className="font-headline-md text-headline-sm sm:text-headline-md text-on-surface font-extrabold leading-tight">{avgText}</span>
<span className="font-label-sm text-label-sm text-outline leading-tight">Avg Score (All Quizzes)</span>
</div>
</div>
{/* Metric 3 */}
<div className="p-space-md rounded bg-surface shadow-[-4px_-4px_10px_rgb(var(--hl)/calc(0.9*var(--hl-a))),4px_4px_10px_rgb(var(--sh)/0.6)] flex flex-col items-start sm:flex-row sm:items-center gap-space-sm transition-transform hover:-translate-y-0.5">
<div className="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shadow-[-2px_-2px_5px_rgb(var(--hl)/calc(0.8*var(--hl-a))),2px_2px_5px_rgb(var(--sh)/0.5)]">
<span className="material-symbols-outlined text-[24px]">verified</span>
</div>
<div className="flex flex-col min-w-0">
<span className="font-headline-md text-headline-sm sm:text-headline-md text-on-surface font-extrabold leading-tight">{stats.count} {stats.count === 1 ? 'Quiz' : 'Quizzes'}</span>
<span className="font-label-sm text-label-sm text-outline leading-tight">Completed on This Device</span>
</div>
</div>
{/* Metric 4 */}
<div className="p-space-md rounded bg-surface shadow-[-4px_-4px_10px_rgb(var(--hl)/calc(0.9*var(--hl-a))),4px_4px_10px_rgb(var(--sh)/0.6)] flex flex-col items-start sm:flex-row sm:items-center gap-space-sm transition-transform hover:-translate-y-0.5">
<div className="w-12 h-12 rounded-full bg-error-container flex items-center justify-center text-on-error-container shadow-[-2px_-2px_5px_rgb(var(--hl)/calc(0.8*var(--hl-a))),2px_2px_5px_rgb(var(--sh)/0.5)]">
<span className="material-symbols-outlined text-[24px]">hourglass_top</span>
</div>
<div className="flex flex-col min-w-0">
<span className="font-headline-md text-headline-sm sm:text-headline-md text-error font-extrabold leading-tight">{nextExam ? (nextExam.days === 0 ? 'Today' : `${nextExam.days} ${nextExam.days === 1 ? 'Day' : 'Days'}`) : 'None'}</span>
<span className="font-label-sm text-label-sm text-outline leading-tight" title={nextExam?.title}>{nextExam ? nextExam.title : 'No upcoming exams'}</span>
</div>
</div>
</div>
</div>
</section>
{/* Interactive Document Drop Playground Teaser */}
<section className="rounded-xl bg-surface p-space-lg md:p-space-xl shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)] flex flex-col md:flex-row items-center justify-between gap-space-lg">
<div className="flex flex-col max-w-xl space-y-space-xs">
<span className="font-label-sm text-label-sm text-secondary font-extrabold tracking-wider uppercase">Direct Conversion Sandbox</span>
<h2 className="font-headline-lg text-headline-lg text-on-surface">Try dropping this week's hardest slide deck</h2>
<p className="font-body-md text-body-md text-on-surface-variant">
        Upload lecture notes as a PDF, a text file or a photo. Gemini reads the text and images and writes questions only from your material.
      </p>
</div>
{/* Drop Zone Well */}
<div role="button" tabIndex={0} onClick={() => navigate('/generate')} onKeyDown={(e) => e.key === 'Enter' && navigate('/generate')} className="w-full md:w-auto md:min-w-[420px] rounded-lg bg-surface-container-low p-space-lg flex flex-col items-center justify-center text-center shadow-[inset_4px_4px_8px_rgb(var(--sh)/0.7),inset_-4px_-4px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a)))] cursor-pointer group hover:bg-surface-container transition-all" id="drop-well">
<div className="w-14 h-14 rounded-full bg-surface flex items-center justify-center text-primary-container shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_3px_8px_rgb(var(--sh)/0.6)] group-hover:scale-110 transition-transform">
<span className="material-symbols-outlined text-[28px]">cloud_upload</span>
</div>
<p className="font-label-lg text-label-lg text-on-surface mt-space-sm font-bold">
        Drag &amp; Drop PDFs, Text or Photos
      </p>
<p className="font-body-sm text-body-sm text-outline mt-0.5">
        PDF, TXT, PNG, JPG or WEBP up to 15MB
      </p>
<div className="mt-space-md flex items-center gap-space-xs">
<span className="px-space-sm py-0.5 rounded-full bg-surface text-on-surface-variant font-label-sm text-label-sm shadow-[-2px_-2px_4px_rgb(var(--hl)/calc(0.9*var(--hl-a))),2px_2px_4px_rgb(var(--sh)/0.5)]">.pdf</span>
<span className="px-space-sm py-0.5 rounded-full bg-surface text-on-surface-variant font-label-sm text-label-sm shadow-[-2px_-2px_4px_rgb(var(--hl)/calc(0.9*var(--hl-a))),2px_2px_4px_rgb(var(--sh)/0.5)]">.txt</span>
<span className="px-space-sm py-0.5 rounded-full bg-surface text-on-surface-variant font-label-sm text-label-sm shadow-[-2px_-2px_4px_rgb(var(--hl)/calc(0.9*var(--hl-a))),2px_2px_4px_rgb(var(--sh)/0.5)]">.png / .jpg / handwritten</span>
</div>
</div>
</section>
{/* Visual Study Atmosphere Showcase */}
<section className="grid grid-cols-1 md:grid-cols-2 gap-space-lg items-center">
<div className="rounded-xl overflow-hidden shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)] bg-surface p-space-sm">
<img className="w-full h-80 rounded-lg object-cover" alt="A focused college student studying in a modern minimalist bright study lounge, taking notes beside a tactile glass tablet showing colorful quiz cards, soft diffused morning daylight, clean aesthetic with emerald green and violet accent stationery on wood desk" src="/stitch/study-lounge.jpg"/>
</div>
<div className="rounded-xl overflow-hidden shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)] bg-surface p-space-sm">
<img className="w-full h-80 rounded-lg object-cover" alt="Close up view of collegiate study desk with physical notebooks filled with computer science diagrams, an elevated tablet running interactive flashcard animations with green and indigo glowing UI elements, clean high key tactile aesthetic" src="/stitch/study-desk.jpg"/>
</div>
</section>
{/* 3-Step 'How It Works' Section */}
<section className="flex flex-col space-y-space-lg">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
<div>
<span className="font-label-sm text-label-sm text-primary font-extrabold uppercase tracking-wider block mb-1">Simple 3-Phase Workflow</span>
<h2 className="font-headline-lg text-headline-lg text-on-surface">Designed to cure study fatigue forever.</h2>
</div>
<p className="font-body-md text-body-md text-on-surface-variant max-w-md">
        From chaotic raw files to confident exam performance without manual flashcard typing.
      </p>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
{/* Step 1 Card */}
<div className="group rounded-xl bg-surface p-space-lg shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)] hover:shadow-[-8px_-8px_20px_rgb(var(--hl)/calc(1*var(--hl-a))),8px_12px_24px_rgb(var(--sh)/0.85)] hover:-translate-y-1 transition-all flex flex-col justify-between">
<div>
{/* Tactile Step Badge */}
<div className="flex items-center justify-between mb-space-md">
<span className="w-12 h-12 rounded-full bg-secondary-fixed text-secondary font-headline-md text-headline-md flex items-center justify-center font-extrabold shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_3px_8px_rgb(var(--sh)/0.6)]">
              1
            </span>
<span className="material-symbols-outlined text-secondary text-[28px]">file_open</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface mb-space-xs">
            Drop Your Notes
          </h3>
<p className="font-body-md text-body-md text-on-surface-variant">
            PDF lecture notes, text files, photos of handwritten pages, or notes pasted straight into the box.
          </p>
</div>
{/* Micro Tactile Footer */}
<div className="mt-space-lg pt-space-md rounded bg-surface-container-low p-space-sm shadow-[inset_2px_2px_4px_rgb(var(--sh)/0.6),inset_-2px_-2px_4px_rgb(var(--hl)/calc(0.8*var(--hl-a)))] flex items-center gap-space-xs text-on-surface-variant">
<span className="material-symbols-outlined text-[18px] text-secondary">check_circle</span>
<span className="font-label-sm text-label-sm">PDF, text &amp; image input</span>
</div>
</div>
{/* Step 2 Card */}
<div className="group rounded-xl bg-surface p-space-lg shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)] hover:shadow-[-8px_-8px_20px_rgb(var(--hl)/calc(1*var(--hl-a))),8px_12px_24px_rgb(var(--sh)/0.85)] hover:-translate-y-1 transition-all flex flex-col justify-between">
<div>
<div className="flex items-center justify-between mb-space-md">
<span className="w-12 h-12 rounded-full bg-primary-fixed text-primary font-headline-md text-headline-md flex items-center justify-center font-extrabold shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_3px_8px_rgb(var(--sh)/0.6)]">
              2
            </span>
<span className="material-symbols-outlined text-primary text-[28px]">auto_awesome</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface mb-space-xs">
            AI Brews Targeted Quizzes
          </h3>
<p className="font-body-md text-body-md text-on-surface-variant">
            Google Gemini writes multiple-choice questions from your material at the difficulty you pick, each with four options.
          </p>
</div>
<div className="mt-space-lg pt-space-md rounded bg-surface-container-low p-space-sm shadow-[inset_2px_2px_4px_rgb(var(--sh)/0.6),inset_-2px_-2px_4px_rgb(var(--hl)/calc(0.8*var(--hl-a)))] flex items-center gap-space-xs text-on-surface-variant">
<span className="material-symbols-outlined text-[18px] text-primary">speed</span>
<span className="font-label-sm text-label-sm">5, 10, 15 or 20 questions per quiz</span>
</div>
</div>
{/* Step 3 Card */}
<div className="group rounded-xl bg-surface p-space-lg shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)] hover:shadow-[-8px_-8px_20px_rgb(var(--hl)/calc(1*var(--hl-a))),8px_12px_24px_rgb(var(--sh)/0.85)] hover:-translate-y-1 transition-all flex flex-col justify-between">
<div>
<div className="flex items-center justify-between mb-space-md">
<span className="w-12 h-12 rounded-full bg-tertiary-fixed text-tertiary font-headline-md text-headline-md flex items-center justify-center font-extrabold shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_3px_8px_rgb(var(--sh)/0.6)]">
              3
            </span>
<span className="material-symbols-outlined text-tertiary text-[28px]">military_tech</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface mb-space-xs">
            Practice, Review &amp; Ace
          </h3>
<p className="font-body-md text-body-md text-on-surface-variant">
            Answer one question at a time, flag the tricky ones, then get your score and an explanation for every question.
          </p>
</div>
<div className="mt-space-lg pt-space-md rounded bg-surface-container-low p-space-sm shadow-[inset_2px_2px_4px_rgb(var(--sh)/0.6),inset_-2px_-2px_4px_rgb(var(--hl)/calc(0.8*var(--hl-a)))] flex items-center gap-space-xs text-on-surface-variant">
<span className="material-symbols-outlined text-[18px] text-tertiary">alarm</span>
<span className="font-label-sm text-label-sm">Exam dates tracked in the Calendar</span>
</div>
</div>
</div>
</section>
{/* Feature Grid: 4 Core Capabilities */}
<section className="flex flex-col space-y-space-lg">
<div>
<span className="font-label-sm text-label-sm text-secondary font-extrabold uppercase tracking-wider block mb-1">What PrepWise Does</span>
<h2 className="font-headline-lg text-headline-lg text-on-surface">Tools that turn your notes into practice.</h2>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
{/* Feature 1: AI Question Generator */}
<div className="rounded-xl bg-surface p-space-lg shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)] flex flex-col justify-between">
<div className="flex flex-col space-y-space-sm">
<div className="flex items-center justify-between">
<div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-primary-container shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_3px_8px_rgb(var(--sh)/0.6)]">
<span className="material-symbols-outlined text-[26px]">tune</span>
</div>
<span className="px-space-sm py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-bold">3 Levels</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface">Adaptive Question Generator</h3>
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Pick Easy, Medium or Hard, choose how many questions you want, and optionally name a focus topic. Every quiz is multiple-choice with explanations.
          </p>
</div>
{/* Interactive Pill Switcher Demo */}
<div className="mt-space-md p-space-sm rounded-lg bg-surface-container-low shadow-[inset_3px_3px_6px_rgb(var(--sh)/0.6),inset_-3px_-3px_6px_rgb(var(--hl)/calc(0.85*var(--hl-a)))] flex items-center justify-between gap-space-xs">
<span className="flex-1 py-1.5 px-space-xs rounded-full bg-surface shadow-[-2px_-2px_4px_rgb(var(--hl)/calc(0.9*var(--hl-a))),2px_2px_4px_rgb(var(--sh)/0.6)] font-label-sm text-label-sm text-on-surface text-center font-bold">Easy</span>
<span className="flex-1 py-1.5 px-space-xs rounded-full bg-secondary text-on-secondary shadow-[0_2px_4px_rgba(70,72,212,0.4)] font-label-sm text-label-sm text-center font-bold">Medium</span>
<span className="flex-1 py-1.5 px-space-xs rounded-full text-outline-variant hover:text-on-surface font-label-sm text-label-sm text-center font-bold transition-colors">Hard</span>
</div>
</div>
{/* Feature 2: Spaced Repetition Flash Reviews */}
<div className="rounded-xl bg-surface p-space-lg shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)] flex flex-col justify-between">
<div className="flex flex-col space-y-space-sm">
<div className="flex items-center justify-between">
<div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-secondary shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_3px_8px_rgb(var(--sh)/0.6)]">
<span className="material-symbols-outlined text-[26px]">menu_book</span>
</div>
<span className="px-space-sm py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-bold">{subjects.length} Subjects</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface">Ready-Made Subject Quizzes</h3>
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            No notes handy? Practise from the built-in library: {questionCount} hand-written questions across {subjects.map((x) => x.title).join(', ')}.
          </p>
</div>
{/* Subject chips */}
<div className="mt-space-md flex flex-wrap items-center gap-space-sm">
{subjects.map((x) => (
<button key={x.key} type="button" onClick={() => navigate(`/subjects/${x.key}`)} className="px-space-sm py-1 rounded bg-surface shadow-[-2px_-2px_4px_rgb(var(--hl)/calc(0.9*var(--hl-a))),2px_2px_4px_rgb(var(--sh)/0.6)] font-label-sm text-label-sm text-on-surface hover:text-secondary transition-colors">
{x.icon} {x.title}
</button>
))}
</div>
</div>
{/* Feature 3: Smart Mistake Reviser */}
<div className="rounded-xl bg-surface p-space-lg shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)] flex flex-col justify-between">
<div className="flex flex-col space-y-space-sm">
<div className="flex items-center justify-between">
<div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-error shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_3px_8px_rgb(var(--sh)/0.6)]">
<span className="material-symbols-outlined text-[26px]">replay</span>
</div>
<span className="px-space-sm py-0.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm font-bold">Last Quiz</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface">Mistake Review</h3>
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            After every quiz you see each question you missed, the right answer and why it is right, so you know exactly what to revise.
          </p>
</div>
<div className="mt-space-md p-space-sm rounded bg-error-container/20 flex items-center justify-between">
<span className="font-label-sm text-label-sm text-on-error-container font-semibold">{lastQuiz ? `Mistakes in your last quiz: ${lastQuiz.mistakes} of ${lastQuiz.total}` : 'No quiz submitted yet'}</span>
<button onClick={() => navigate(lastQuiz ? '/result' : '/generate')} className="px-space-sm py-1 rounded-full bg-surface text-error font-label-sm text-label-sm font-bold shadow-[-2px_-2px_4px_rgb(var(--hl)/calc(0.9*var(--hl-a))),2px_2px_4px_rgb(var(--sh)/0.5)] hover:bg-error-container transition-colors" type="button">{lastQuiz ? 'Review Mistakes' : 'Take a Quiz'}</button>
</div>
</div>
{/* Feature 4: Exam Readiness Meter */}
<div className="rounded-xl bg-surface p-space-lg shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)] flex flex-col justify-between">
<div className="flex flex-col space-y-space-sm">
<div className="flex items-center justify-between">
<div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-primary font-headline-md text-headline-md shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_3px_8px_rgb(var(--sh)/0.6)]">
<span className="material-symbols-outlined text-[26px]">analytics</span>
</div>
<span className="px-space-sm py-0.5 rounded-full bg-primary-container text-on-primary-container font-label-sm text-label-sm font-bold">This Device</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface">Score Tracker</h3>
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Every quiz you submit is saved in this browser, so your average score, quiz count and daily streak build up as you practise.
          </p>
</div>
{/* Metric Display Bar */}
<div className="mt-space-md space-y-1">
<div className="flex justify-between font-label-sm text-label-sm">
<span className="text-on-surface font-bold">{stats.count ? `Average score: ${stats.avg}%` : 'No scores yet'}</span>
<span className="text-primary font-extrabold">{stats.count} {stats.count === 1 ? 'quiz' : 'quizzes'}</span>
</div>
<div className="w-full h-3 rounded-full bg-surface-container shadow-[inset_2px_2px_4px_rgb(var(--sh)/0.7)] overflow-hidden">
<div style={{width: `${stats.avg ?? 0}%`}} className="h-full bg-gradient-to-r from-secondary to-primary-container rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
</div>
</div>
</div>
</div>
</section>
{/* Final Call to Action Section */}
<section className="rounded-xl bg-gradient-to-br from-surface to-surface-container-low p-space-lg md:p-space-xl shadow-[-8px_-8px_20px_rgb(var(--hl)/calc(1.0*var(--hl-a))),8px_14px_28px_rgb(var(--sh)/0.85)] flex flex-col items-center text-center space-y-space-md">
<div className="w-16 h-16 rounded-full bg-surface flex items-center justify-center text-secondary shadow-[-4px_-4px_10px_rgb(var(--hl)/calc(0.9*var(--hl-a))),4px_4px_10px_rgb(var(--sh)/0.6)]">
<span className="material-symbols-outlined text-[32px]">school</span>
</div>
<h2 className="font-display-hero text-headline-lg md:text-headline-lg text-on-surface max-w-xl">
      Ready to transform your study routine tonight?
    </h2>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
      Upload your own notes, or try the built-in sample quiz with no setup at all.
    </p>
<div className="pt-space-xs flex flex-wrap justify-center gap-space-md">
<button onClick={() => navigate('/generate')} className="px-space-xl py-4 rounded-full bg-primary-container text-on-primary-container font-label-lg text-label-lg shadow-[0_6px_0_#005236,-4px_-4px_10px_rgb(var(--hl)/calc(0.9*var(--hl-a))),4px_8px_16px_rgba(16,185,129,0.35)] hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_2px_0_#005236] transition-all cursor-pointer" type="button">
        ⚡ Launch Instant Quiz Now
      </button>
<button onClick={() => navigate('/subjects')} className="px-space-lg py-4 rounded-full bg-surface text-on-surface font-label-lg text-label-lg shadow-[-4px_-4px_10px_rgb(var(--hl)/calc(0.9*var(--hl-a))),4px_4px_10px_rgb(var(--sh)/0.7)] hover:text-secondary active:shadow-[inset_3px_3px_6px_rgb(var(--sh)/0.6)] transition-all cursor-pointer" type="button">
        Explore {subjects.length} Subjects
      </button>
</div>
</section>
</div>
  );
}

export default Home;
