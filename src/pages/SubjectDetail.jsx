import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Button from '../components/Button';
import { subjectQuizzes } from '../data/subjectQuizzes';
import { startQuiz } from '../store/quizSlice';
import NotFound from './NotFound';

// Dynamic route /subjects/:subjectId (the id comes from the URL)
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
    <section className="card big stack">
      <div className="row between" style={{ gap: '1.5rem' }}>
        <div className="row" style={{ gap: '1rem' }}>
          <span className="circle lg bg-amber"><span className="icon">{subject.icon}</span></span>
          <div className="stack-sm">
            <span className="chip flat bg-indigo" style={{ alignSelf: 'flex-start' }}>{subject.category}</span>
            <h1 className="title">{subject.title}</h1>
            <p className="muted">{subject.description}</p>
          </div>
        </div>
        <div className="row">
          <Button variant="secondary" onClick={handleStart}>Start {subject.questions.length}-Question Practice</Button>
          <Link to="/subjects" className="btn">← Back to Library</Link>
        </div>
      </div>

      <div className="row between">
        <h2 className="h3">Questions in this set</h2>
        <span className="muted small">{subject.questions.length} available</span>
      </div>
      {subject.questions.map((q, i) => (
        <div key={i} className="card soft row" style={{ padding: '1rem' }}>
          <span className="circle bg-mint" style={{ width: 40, height: 40, fontSize: 15 }}>{String(i + 1).padStart(2, '0')}</span>
          <span>{q.question}</span>
        </div>
      ))}
    </section>
  );
}

export default SubjectDetail;
