import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Button from '../components/Button';

// Result page: score summary + review of every question
function Result() {
  const navigate = useNavigate();
  const { questions, userAnswers, score } = useSelector((state) => state.quiz);

  const total = questions.length;
  const percentage = Math.round((score / total) * 100);

  return (
    <div className="stack-lg" style={{ maxWidth: '56rem', margin: '0 auto' }}>
      <header className="stack-sm text-center">
        <span className="icon text-green" style={{ fontSize: 48 }}>celebration</span>
        <h1 className="title">Quiz Completed!</h1>
        <p className="muted">Here is a breakdown of your quiz performance.</p>
      </header>

      <section className="card big row" style={{ justifyContent: 'space-around', gap: '1.5rem' }}>
        <div className="circle lg bg-mint" style={{ width: 110, height: 110 }}>{score}<span className="small">/{total}</span></div>
        <div className="text-center"><div className="title text-green">{score}</div><div className="muted small">Correct</div></div>
        <div className="text-center"><div className="title text-red">{total - score}</div><div className="muted small">Incorrect</div></div>
        <div className="text-center"><div className="title text-indigo">{percentage}%</div><div className="muted small">Score</div></div>
      </section>

      <section className="stack">
        <h2 className="subtitle">Detailed Answer Review</h2>
        {questions.map((q, i) => {
          const userAnswer = userAnswers[i];
          const isCorrect = userAnswer === q.answer;
          return (
            <div key={i} className={`card review-card stack-sm ${isCorrect ? '' : 'wrong'}`}>
              <div className="row between">
                <span className="eyebrow text-indigo">Question {i + 1}</span>
                <span className={`chip flat ${isCorrect ? 'bg-mint' : 'bg-red'}`}>{isCorrect ? '✓ Correct' : '✗ Incorrect'}</span>
              </div>
              <h3 className="h3">{q.question}</h3>
              <p>Your answer: <strong className={isCorrect ? 'text-green' : 'text-red'}>{userAnswer || 'Not answered'}</strong></p>
              {!isCorrect && <p>Correct answer: <strong className="text-green">{q.answer}</strong></p>}
              {q.explanation && <div className="well small">Explanation: {q.explanation}</div>}
            </div>
          );
        })}
      </section>

      <div className="row center" style={{ gap: '1rem' }}>
        <Button variant="primary" onClick={() => navigate('/subjects')}>Back to Subject Library</Button>
        <Button onClick={() => navigate('/quiz')}>Retake Quiz</Button>
        <Button variant="secondary" onClick={() => navigate('/generate')}>Upload New Notes</Button>
      </div>
    </div>
  );
}

export default Result;
