import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { sampleQuiz } from '../data/sampleQuiz';
import { startQuiz } from '../store/quizSlice';
import FileUpload from '../components/FileUpload';

const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15MB
const MAX_TEXT = 15000;
const COUNTS = [5, 10, 15, 20];
const DIFFICULTIES = [
  { id: 'easy', emoji: '🌱', name: 'Easy', sub: 'Warmup', label: 'Quick Warmup' },
  { id: 'medium', emoji: '⚡', name: 'Medium', sub: 'Midterm', label: 'Standard Exam Prep' },
  { id: 'hard', emoji: '🔥', name: 'Hard', sub: 'Boss Level', label: 'Boss Level Challenge' },
];
const SAMPLE_EXCERPT =
  'Virtual memory gives each process the illusion of a large, contiguous address space. The OS maps virtual pages to physical frames using a page table. A page fault happens when a process touches a page that is not in RAM; the OS then loads it from disk. If every frame is busy, a replacement policy such as LRU or FIFO picks a victim page. Thrashing occurs when the working sets of running processes exceed available frames, so the system spends more time paging than executing.';

// Stitch clay shadows (colors are CSS vars so dark mode works)
const CLAY = 'shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)]';
const CLAY_SM = 'shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_3px_8px_rgb(var(--sh)/0.6)]';
const WELL = 'shadow-[inset_4px_4px_8px_rgb(var(--sh)/0.7),inset_-4px_-4px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a)))]';
const TRACK = 'shadow-[inset_3px_3px_6px_rgb(var(--sh)/0.6),inset_-3px_-3px_6px_rgb(var(--hl)/calc(0.8*var(--hl-a)))]';


// GenerateQuiz page, ported from the Stitch "Generate Quiz" screen
function GenerateQuiz() {
  const [mode, setMode] = useState('upload'); // 'upload' | 'text'
  const [selectedFile, setSelectedFile] = useState(null);
  const [rawText, setRawText] = useState('');
  const [numQuestions, setNumQuestions] = useState(10);
  const [difficulty, setDifficulty] = useState('medium');
  const [focusTopic, setFocusTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    event.target.value = ''; // allow re-selecting the same file after removing it
    if (file && file.size > MAX_FILE_SIZE) {
      setSelectedFile(null);
      setErrorMessage('File is too large. Please upload a file under 15MB.');
    } else if (file) {
      setSelectedFile(file);
      setErrorMessage('');
    }
  };

  // Send the file (or pasted text as a .txt file) to the Express backend
  const handleSubmit = async (event) => {
    event.preventDefault();

    const source =
      mode === 'upload'
        ? selectedFile
        : rawText.trim() && new File([rawText], 'pasted-notes.txt', { type: 'text/plain' });

    if (!source) {
      setErrorMessage(
        mode === 'upload'
          ? 'Please select a PDF document, image, or text file first.'
          : 'Please paste some notes first.'
      );
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    const formData = new FormData();
    formData.append('file', source);
    formData.append('numQuestions', numQuestions);
    formData.append('difficulty', difficulty);
    formData.append('focusTopic', focusTopic.trim());

    try {
      const response = await fetch('/api/generate-quiz', { method: 'POST', body: formData });
      const data = await response.json();

      if (response.ok && data.success && Array.isArray(data.questions)) {
        dispatch(startQuiz(data.questions));
        navigate('/quiz');
      } else {
        setErrorMessage(data.error || 'Unable to generate questions. Please try again.');
      }
    } catch (error) {
      console.error('Fetch error:', error);
      setErrorMessage('Backend server error. Please ensure node server.js is running.');
    } finally {
      setIsLoading(false);
    }
  };

  // Demo mode: offline sample questions
  const handleUseSampleQuiz = () => {
    dispatch(startQuiz(sampleQuiz.slice(0, numQuestions)));
    navigate('/quiz');
  };

  const currentDifficulty = DIFFICULTIES.find((d) => d.id === difficulty);
  const tabClass = (active) =>
    'flex-1 py-space-sm px-space-md rounded-full font-label-md text-label-md transition-all flex items-center justify-center gap-space-xs ' +
    (active ? `bg-surface text-on-surface font-extrabold ${CLAY_SM}` : 'text-on-surface-variant hover:text-on-surface');

  return (
    <div className="stitch flex flex-col w-full">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-space-xs mb-space-lg font-label-md text-label-md text-on-surface-variant">
        <span className="flex items-center gap-1 text-primary font-bold">
          <span className="material-symbols-outlined text-[16px]">neurology</span>
          PrepWise AI
        </span>
        <span>/</span>
        <span className="text-on-surface font-extrabold">Quiz Generator</span>
      </div>

      {/* Editorial header */}
      <div className={`relative mb-space-xl p-space-lg md:p-space-xl rounded-lg bg-surface shadow-[-6px_-6px_16px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_18px_rgb(var(--sh)/0.7)] overflow-hidden`}>
        <div className="absolute -right-8 -top-12 w-64 h-64 bg-primary-fixed/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -left-12 -bottom-12 w-64 h-64 bg-secondary-fixed/40 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-space-xs px-space-md py-1 rounded-full bg-primary-container/15 text-primary mb-space-sm shadow-[inset_2px_2px_4px_rgba(16,185,129,0.2),inset_-2px_-2px_4px_rgb(var(--hl)/calc(0.9*var(--hl-a)))]">
            <span className="material-symbols-outlined text-[16px]">magic_button</span>
            <span className="font-label-sm text-label-sm font-extrabold uppercase tracking-wider">Tactile Knowledge Distiller</span>
          </div>
          <h1 className="font-display-hero text-headline-lg md:text-display-hero text-on-surface font-extrabold tracking-tight">AI Quiz Generator</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-xs">
            Upload your lecture notes (PDF, image or text) or paste them, choose question count, and let PrepWise AI generate custom MCQs.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
        {/* LEFT: source input */}
        <div className="lg:col-span-7 flex flex-col gap-space-lg">
          <div role="tablist" aria-label="Study material source" className={`p-space-xs rounded-full bg-surface-container-low ${TRACK} flex items-center max-w-md`}>
            <button type="button" role="tab" aria-selected={mode === 'upload'} onClick={() => setMode('upload')} className={tabClass(mode === 'upload')}>
              <span className={`material-symbols-outlined text-[18px] ${mode === 'upload' ? 'text-primary' : ''}`}>upload_file</span>
              File Upload
            </button>
            <button type="button" role="tab" aria-selected={mode === 'text'} onClick={() => setMode('text')} className={tabClass(mode === 'text')}>
              <span className={`material-symbols-outlined text-[18px] ${mode === 'text' ? 'text-primary' : ''}`}>edit_note</span>
              Paste Raw Text
            </button>
          </div>

          {mode === 'upload' ? (
            <FileUpload selectedFile={selectedFile} onFileSelect={handleFileSelect} onRemove={() => setSelectedFile(null)} />
          ) : (
            <div className={`rounded-lg p-space-md bg-surface ${CLAY}`}>
              <div className="flex items-center justify-between mb-space-sm">
                <label className="font-label-lg text-label-lg text-on-surface font-extrabold flex items-center gap-space-xs" htmlFor="raw-textarea">
                  <span className="material-symbols-outlined text-secondary">text_snippet</span>
                  Paste Notes or Textbook Excerpts
                </label>
                <span className="font-label-sm text-label-sm text-on-surface-variant font-bold">
                  {rawText.length.toLocaleString()} / {MAX_TEXT.toLocaleString()} chars
                </span>
              </div>
              <div className={`rounded-lg p-space-sm bg-surface-container-low ${WELL}`}>
                <textarea
                  className="w-full bg-transparent font-body-md text-body-md text-on-surface placeholder:text-outline-variant focus:outline-none resize-none p-space-xs"
                  id="raw-textarea"
                  maxLength={MAX_TEXT}
                  rows={9}
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  placeholder="Paste your markdown summaries, flashcard exports, or transcript excerpts here..."
                />
              </div>
              <div className="flex items-center justify-between mt-space-sm pt-space-xs font-label-sm text-label-sm text-on-surface-variant">
                <span>Tip: Structured bullet points give sharper questions.</span>
                <button className="text-secondary font-bold hover:underline" type="button" onClick={() => setRawText(SAMPLE_EXCERPT)}>
                  Sample Excerpt
                </button>
              </div>
            </div>
          )}

          {/* Study tip card */}
          <div className={`rounded-lg p-space-lg bg-surface ${CLAY} flex flex-col sm:flex-row items-center gap-space-lg`}>
            <div className={`w-24 h-24 rounded-lg bg-surface-container-low flex items-center justify-center shrink-0 ${TRACK}`}>
              <svg className="w-16 h-16 text-primary" fill="none" viewBox="0 0 64 64" aria-hidden="true">
                <circle cx="32" cy="32" fill="#dce9ff" opacity="0.6" r="28"></circle>
                <path d="M22 36C22 30.4772 26.4772 26 32 26C37.5228 26 42 30.4772 42 36V42H22V36Z" fill="#10b981"></path>
                <circle cx="32" cy="20" fill="#4648d4" r="6"></circle>
                <path d="M27 44H37V48H27V44Z" fill="#6c7a71"></path>
                <path d="M29 32L32 35L36 30" stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
            </div>
            <div>
              <div className="inline-flex items-center gap-1 font-label-sm text-label-sm text-tertiary font-extrabold uppercase tracking-wide">
                <span className="material-symbols-outlined text-[16px]">psychology_alt</span>
                Cognitive Science Principle
              </div>
              <h4 className="font-headline-sm text-headline-sm text-on-surface font-extrabold mt-0.5">The Testing Effect</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                Testing yourself on fresh notes strengthens long-term retention far more than passive re-reading.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT: session parameters */}
        <div className="lg:col-span-5 flex flex-col gap-space-lg">
          <div className={`rounded-lg p-space-lg md:p-space-xl bg-surface ${CLAY}`}>
            <div className="flex items-center justify-between pb-space-md mb-space-md bg-surface-container-low/50 -mx-space-lg -mt-space-lg md:-mx-space-xl md:-mt-space-xl p-space-lg rounded-t-lg shadow-[inset_0_-2px_4px_rgb(var(--sh)/0.3)]">
              <div>
                <h2 className="font-headline-sm text-headline-sm text-on-surface font-extrabold">Session Parameters</h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Calibrate quiz length, intensity and focus</p>
              </div>
              <span className="material-symbols-outlined text-primary text-[28px]">tune</span>
            </div>

            <div className="flex flex-col gap-space-lg">
              {errorMessage && (
                <div role="alert" className="flex items-start gap-space-xs px-space-md py-space-sm rounded-lg bg-error-container text-on-error-container font-label-md text-label-md">
                  <span className="material-symbols-outlined text-[18px]">error</span>
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Question count */}
              <div role="group" aria-labelledby="count-label">
                <div className="flex items-center justify-between mb-space-xs">
                  <span id="count-label" className="font-label-lg text-label-lg text-on-surface font-extrabold">Question Count</span>
                  <span className="font-label-sm text-label-sm text-primary font-bold">10 Recommended</span>
                </div>
                <div className={`grid grid-cols-4 gap-space-xs p-1.5 rounded-full bg-surface-container-low ${TRACK}`}>
                  {COUNTS.map((n) => (
                    <button
                      key={n}
                      type="button"
                      aria-pressed={numQuestions === n}
                      onClick={() => setNumQuestions(n)}
                      className={
                        numQuestions === n
                          ? 'py-space-xs rounded-full font-label-md text-label-md bg-surface text-primary font-extrabold shadow-[-2px_-2px_6px_rgb(var(--hl)/calc(0.9*var(--hl-a))),2px_2px_6px_rgb(var(--sh)/0.7)] transition-all'
                          : 'py-space-xs rounded-full font-label-md text-label-md text-on-surface-variant transition-all font-bold'
                      }
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty */}
              <div role="group" aria-labelledby="difficulty-heading">
                <div className="flex items-center justify-between mb-space-xs">
                  <span id="difficulty-heading" className="font-label-lg text-label-lg text-on-surface font-extrabold">Difficulty Level</span>
                  <span className="font-label-sm text-label-sm text-secondary font-bold">{currentDifficulty.label}</span>
                </div>
                <div className="grid grid-cols-3 gap-space-sm">
                  {DIFFICULTIES.map((d) => {
                    const active = d.id === difficulty;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setDifficulty(d.id)}
                        className={
                          active
                            ? 'p-space-sm rounded-lg bg-surface text-secondary shadow-[-4px_-4px_10px_rgb(var(--hl)/calc(1*var(--hl-a))),4px_4px_12px_rgba(96,99,238,0.25)] transform -translate-y-1 flex flex-col items-center justify-center gap-1 transition-all'
                            : `p-space-sm rounded-lg bg-surface flex flex-col items-center justify-center gap-1 ${CLAY_SM} hover:translate-y-[-2px] transition-all`
                        }
                      >
                        <span className="text-xl" aria-hidden="true">{d.emoji}</span>
                        <span className={`font-label-md text-label-md font-extrabold ${active ? 'text-secondary' : 'text-on-surface'}`}>{d.name}</span>
                        <span className={`font-label-sm text-label-sm ${active ? 'text-secondary font-semibold' : 'text-on-surface-variant'}`}>{d.sub}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Focus topic */}
              <div>
                <label className="font-label-lg text-label-lg text-on-surface font-extrabold mb-space-xs block" htmlFor="focus-topic">
                  Focus Topic &amp; Keywords <span className="font-body-sm text-body-sm text-on-surface-variant font-normal">(Optional)</span>
                </label>
                <div className={`rounded-lg p-space-sm bg-surface-container-low ${WELL} flex items-center gap-space-xs`}>
                  <span className="material-symbols-outlined text-outline-variant text-[20px] ml-1">target</span>
                  <input
                    className="w-full bg-transparent font-body-md text-body-md text-on-surface placeholder:text-outline-variant focus:outline-none px-space-xs"
                    id="focus-topic"
                    maxLength={200}
                    placeholder="e.g. Page replacement, TLB, Thrashing"
                    type="text"
                    value={focusTopic}
                    onChange={(e) => setFocusTopic(e.target.value)}
                  />
                </div>
              </div>

              {/* CTA */}
              <div className="pt-space-xs flex flex-col gap-space-md">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-space-md px-space-lg rounded-full bg-primary-container text-on-primary-container font-headline-sm text-headline-sm font-extrabold flex items-center justify-center gap-space-sm transition-all transform active:translate-y-1 shadow-[0_8px_0_#006c49,-4px_-4px_12px_rgb(var(--hl)/calc(0.9*var(--hl-a))),4px_12px_20px_rgba(16,185,129,0.45)] hover:shadow-[0_10px_0_#006c49,-4px_-4px_14px_rgb(var(--hl)/calc(1*var(--hl-a))),4px_16px_28px_rgba(16,185,129,0.5)] disabled:opacity-70 disabled:cursor-wait"
                >
                  {isLoading ? (
                    <>
                      <span className="material-symbols-outlined animate-spin">progress_activity</span>
                      <span>Generating your quiz...</span>
                    </>
                  ) : (
                    <>
                      <span aria-hidden="true">🚀</span>
                      <span>Generate Quiz with AI</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleUseSampleQuiz}
                  disabled={isLoading}
                  className={`w-full py-3 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg ${CLAY_SM} active:shadow-[inset_2px_2px_5px_rgb(var(--sh)/0.7),inset_-2px_-2px_5px_rgb(var(--hl)/calc(0.9*var(--hl-a)))] transition-all disabled:opacity-50`}
                >
                  Use Sample Quiz (Demo Mode)
                </button>
                <p className="font-label-sm text-label-sm text-center text-on-surface-variant" aria-live="polite">
                  {isLoading ? 'Analyzing study material & constructing MCQs...' : 'Questions are generated only from your material'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default GenerateQuiz;
