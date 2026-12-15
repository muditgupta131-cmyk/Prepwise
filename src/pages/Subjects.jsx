import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import { subjectQuizzes } from '../data/subjectQuizzes';

const subjects = Object.entries(subjectQuizzes).map(([key, subject]) => ({ key, ...subject }));
const totalQuestions = subjects.reduce((sum, subject) => sum + subject.questions.length, 0);

// Subject library with a search box (search / filter pattern)
function Subjects() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  // useMemo: only re-filter when the search text changes
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return subjects.filter((s) => `${s.title} ${s.category} ${s.description}`.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="stack-lg">
      <section className="row between" style={{ alignItems: 'flex-end', gap: '1rem' }}>
        <div className="stack-sm">
          <span className="eyebrow">Practice Library</span>
          <h1 className="title">Select a Subject to Practice</h1>
          <p className="muted">Choose a subject to start an instant practice quiz built from ready-made MCQs.</p>
        </div>
        <div className="card soft row" style={{ gap: '1.5rem', padding: '0.75rem 1.5rem' }}>
          <div><div className="muted small">Subjects</div><strong className="subtitle">{subjects.length}</strong></div>
          <div><div className="muted small">Questions</div><strong className="subtitle">{totalQuestions}</strong></div>
        </div>
      </section>

      <input
        type="search"
        className="input"
        style={{ maxWidth: '36rem' }}
        placeholder="Filter subjects or topics..."
        aria-label="Search subjects"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <section className="grid-2">
        {visible.map((s) => (
          <div key={s.key} className="card big hover stack">
            <div className="row">
              <span className="circle lg bg-indigo"><span className="icon">{s.icon}</span></span>
              <div>
                <span className="eyebrow text-indigo">{s.category}</span>
                <h2 className="subtitle">{s.title}</h2>
              </div>
            </div>
            <p className="muted">{s.description}</p>
            <div className="row between">
              <span className="chip flat">{s.questions.length} Questions</span>
              <Button variant="primary" onClick={() => navigate(`/subjects/${s.key}`)}>Practice Now →</Button>
            </div>
          </div>
        ))}
        {visible.length === 0 && <p className="muted">No subjects match "{query}".</p>}
      </section>
    </div>
  );
}

export default Subjects;
