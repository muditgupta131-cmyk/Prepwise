import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import { useExams } from '../context/ExamContext';
import { daysUntil } from '../data/quizHistory';

// Form validation: returns { field: message } for every invalid field
function validate({ title, date }) {
  const errors = {};
  if (title.trim().length < 3) errors.title = 'Exam name must be at least 3 characters.';
  if (!date) errors.date = 'Please pick an exam date.';
  else if (daysUntil(date) < 0) errors.date = 'Exam date cannot be in the past.';
  return errors;
}

// Study planner: add, list (sorted by date) and delete exams (CRUD with Context)
function CalendarPage() {
  const navigate = useNavigate();
  const { exams, addExam, deleteExam } = useExams();
  const [form, setForm] = useState({ title: '', date: '' });
  const [errors, setErrors] = useState({});
  const titleRef = useRef(null); // useRef: focus the name box again after adding

  // One handler for every input, using the input's name attribute
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    addExam(form.title.trim(), form.date);
    setForm({ title: '', date: '' });
    titleRef.current.focus();
  };

  const sortedExams = [...exams].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="stack-lg">
      <header className="stack-sm text-center">
        <span className="eyebrow">Study Planner</span>
        <h1 className="title">📅 Upcoming Exams &amp; Test Dates</h1>
        <p className="muted">Keep track of your test dates and generate practice quizzes before exam day.</p>
      </header>

      <form className="card big stack" onSubmit={handleSubmit} noValidate>
        <h2 className="h3">Add New Upcoming Exam</h2>
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <input
            ref={titleRef}
            name="title"
            className="input"
            style={{ flex: '2 1 220px' }}
            placeholder="Exam name (e.g. React Viva)"
            value={form.title}
            onChange={handleChange}
            aria-invalid={!!errors.title}
          />
          <input
            type="date"
            name="date"
            className="input"
            style={{ flex: '1 1 160px' }}
            value={form.date}
            onChange={handleChange}
            aria-invalid={!!errors.date}
          />
          <Button type="submit" variant="primary">Add Exam +</Button>
        </div>
        {(errors.title || errors.date) && <div className="alert" role="alert">⚠️ {errors.title || errors.date}</div>}
      </form>

      <section className="grid-3">
        {sortedExams.map((exam) => (
          <div key={exam.id} className="card stack" style={{ borderTop: '5px solid var(--amber)' }}>
            <div className="row between">
              <span className="chip flat bg-amber">📅 {exam.date}</span>
              <button className="icon-btn" onClick={() => deleteExam(exam.id)} aria-label={`Remove ${exam.title}`}>
                <span className="icon">close</span>
              </button>
            </div>
            <h3 className="h3">{exam.title}</h3>
            <Button onClick={() => navigate('/generate')}>Prepare Quiz</Button>
          </div>
        ))}
        {exams.length === 0 && <p className="muted">No exams yet. Add one above.</p>}
      </section>
    </div>
  );
}

export default CalendarPage;
