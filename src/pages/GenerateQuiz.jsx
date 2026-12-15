import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Button from '../components/Button';
import FileUpload from '../components/FileUpload';
import { sampleQuiz } from '../data/sampleQuiz';
import { startQuiz } from '../store/quizSlice';

const MAX_FILE_SIZE = 4 * 1024 * 1024; // 4MB: Vercel rejects request bodies over ~4.5MB
const MAX_TEXT = 15000;
const COUNTS = [5, 10, 15, 20];
const DIFFICULTIES = [
  { id: 'easy', icon: 'eco', name: 'Easy', sub: 'Warmup' },
  { id: 'medium', icon: 'bolt', name: 'Medium', sub: 'Midterm' },
  { id: 'hard', icon: 'local_fire_department', name: 'Hard', sub: 'Boss Level' },
];
const SAMPLE_TEXT =
  'Virtual memory gives each process the illusion of a large, contiguous address space. The OS maps virtual pages to physical frames using a page table. A page fault happens when a process touches a page that is not in RAM; the OS then loads it from disk. If every frame is busy, a replacement policy such as LRU or FIFO picks a victim page. Thrashing occurs when the working sets of running processes exceed available frames, so the system spends more time paging than executing.';

function GenerateQuiz() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Form state (controlled components)
  const [mode, setMode] = useState('upload'); // 'upload' or 'text'
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [numQuestions, setNumQuestions] = useState(10);
  const [difficulty, setDifficulty] = useState('medium');
  const [focusTopic, setFocusTopic] = useState('');

  // Async request state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileSelect = (e) => {
    const chosen = e.target.files[0];
    e.target.value = ''; // lets the same file be picked again after removing it
    if (!chosen) return;
    if (chosen.size > MAX_FILE_SIZE) {
      setFile(null);
      setError('File is too large. Please upload a file under 4MB.');
    } else {
      setFile(chosen);
      setError('');
    }
  };

  // Send the material to the backend (REST API, POST with FormData)
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Pasted text is sent as a .txt file, so the server handles both modes the same way
    const source = mode === 'upload' ? file : text.trim() && new File([text], 'notes.txt', { type: 'text/plain' });
    if (!source) {
      setError(mode === 'upload' ? 'Please select a PDF, image or text file first.' : 'Please paste some notes first.');
      return;
    }

    const formData = new FormData();
    formData.append('file', source);
    formData.append('numQuestions', numQuestions);
    formData.append('difficulty', difficulty);
    formData.append('focusTopic', focusTopic.trim());

    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/generate-quiz', { method: 'POST', body: formData });
      const data = await response.json().catch(() => ({})); // Vercel's 413 reply is plain text, not JSON
      if (response.ok && Array.isArray(data.questions)) {
        dispatch(startQuiz(data.questions));
        navigate('/quiz');
      } else {
        setError(data.error || 'Unable to generate questions. Please try again.');
      }
    } catch {
      setError('Could not reach the server. Is "npm run server" running?');
    } finally {
      setLoading(false);
    }
  };

  // Demo mode: built-in questions, no server needed
  const startSampleQuiz = () => {
    dispatch(startQuiz(sampleQuiz.slice(0, numQuestions)));
    navigate('/quiz');
  };

  return (
    <div className="stack-lg">
      <header className="card big stack-sm">
        <span className="eyebrow">PrepWise AI / Quiz Generator</span>
        <h1 className="hero-title">AI Quiz Generator</h1>
        <p className="lead">Upload your lecture notes (PDF, image or text) or paste them, choose the question count, and let PrepWise AI write custom MCQs.</p>
      </header>

      <form onSubmit={handleSubmit} className="split" noValidate>
        {/* Left: study material */}
        <div className="stack">
          <div className="segmented" role="tablist" style={{ maxWidth: '28rem' }}>
            <button type="button" role="tab" aria-selected={mode === 'upload'} className={mode === 'upload' ? 'active' : ''} onClick={() => setMode('upload')}>
              <span className="icon">upload_file</span> File Upload
            </button>
            <button type="button" role="tab" aria-selected={mode === 'text'} className={mode === 'text' ? 'active' : ''} onClick={() => setMode('text')}>
              <span className="icon">edit_note</span> Paste Text
            </button>
          </div>

          {mode === 'upload' ? (
            <FileUpload file={file} onSelect={handleFileSelect} onRemove={() => setFile(null)} />
          ) : (
            <div className="card stack-sm">
              <div className="row between">
                <label className="label" htmlFor="notes">Paste Notes or Textbook Excerpts</label>
                <span className="muted small">{text.length} / {MAX_TEXT} chars</span>
              </div>
              <textarea
                id="notes"
                className="input"
                rows={9}
                maxLength={MAX_TEXT}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your summaries, flashcards or transcript excerpts here..."
              />
              <div className="row between small muted">
                <span>Tip: bullet points give sharper questions.</span>
                <button type="button" className="link-btn" onClick={() => setText(SAMPLE_TEXT)}>Sample Excerpt</button>
              </div>
            </div>
          )}

          <div className="card row">
            <span className="circle lg"><span className="icon text-indigo">psychology</span></span>
            <div>
              <span className="eyebrow text-amber">Cognitive Science Principle</span>
              <h4 className="h3">The Testing Effect</h4>
              <p className="muted small">Testing yourself on fresh notes strengthens long-term memory far more than re-reading.</p>
            </div>
          </div>
        </div>

        {/* Right: quiz settings */}
        <div className="card big stack">
          <div className="row between">
            <div>
              <h2 className="subtitle">Session Settings</h2>
              <p className="muted small">Quiz length, difficulty and focus</p>
            </div>
            <span className="icon text-green" style={{ fontSize: 28 }}>tune</span>
          </div>

          {error && <div className="alert" role="alert">{error}</div>}

          <div>
            <span className="label">Question Count</span>
            <div className="segmented">
              {COUNTS.map((n) => (
                <button key={n} type="button" aria-pressed={numQuestions === n} className={numQuestions === n ? 'active' : ''} onClick={() => setNumQuestions(n)}>
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="label">Difficulty Level</span>
            <div className="grid-3" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
              {DIFFICULTIES.map((d) => (
                <button key={d.id} type="button" aria-pressed={difficulty === d.id} className={`tile ${difficulty === d.id ? 'active' : ''}`} onClick={() => setDifficulty(d.id)}>
                  <span className="icon" style={{ fontSize: 20 }}>{d.icon}</span>
                  <strong>{d.name}</strong>
                  <span className="small muted">{d.sub}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="label" htmlFor="focus">Focus Topic <span className="muted small">(optional)</span></label>
            <input
              id="focus"
              className="input"
              maxLength={200}
              value={focusTopic}
              onChange={(e) => setFocusTopic(e.target.value)}
              placeholder="e.g. Page replacement, TLB, Thrashing"
            />
          </div>

          <Button type="submit" variant="primary" className="btn-big btn-block" disabled={loading}>
            {loading ? <><span className="icon spin">progress_activity</span> Generating your quiz...</> : 'Generate Quiz with AI'}
          </Button>
          <Button className="btn-block" onClick={startSampleQuiz} disabled={loading}>Use Sample Quiz (Demo Mode)</Button>
          <p className="muted small text-center" aria-live="polite">
            {loading ? 'Reading your material & writing questions...' : 'Questions are generated only from your material'}
          </p>
        </div>
      </form>
    </div>
  );
}

export default GenerateQuiz;
