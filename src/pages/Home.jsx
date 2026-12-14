import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Button from '../components/Button';
import { useExams } from '../context/ExamContext';
import { subjectQuizzes } from '../data/subjectQuizzes';
import { loadHistory, computeStats, daysUntil } from '../data/quizHistory';

// Object -> array: [{ key: 'python', title: ..., questions: [...] }, ...]
const subjects = Object.entries(subjectQuizzes).map(([key, subject]) => ({ key, ...subject }));
const questionCount = subjects.reduce((sum, subject) => sum + subject.questions.length, 0);
const demoSubject = subjects[0];
const demoQuestion = demoSubject.questions[0];

const steps = [
  { icon: 'file_open', color: 'bg-indigo', title: 'Drop Your Notes', text: 'PDF lecture notes, text files, photos of handwritten pages, or notes pasted straight into the box.', note: 'PDF, text & image input' },
  { icon: 'auto_awesome', color: 'bg-mint', title: 'AI Builds Your Quiz', text: 'Google Gemini writes multiple-choice questions from your material at the difficulty you pick.', note: '5, 10, 15 or 20 questions per quiz' },
  { icon: 'military_tech', color: 'bg-amber', title: 'Practice, Review & Ace', text: 'Answer one question at a time, flag the tricky ones, then see your score and an explanation for every answer.', note: 'Exam dates tracked in the Calendar' },
];

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

function Home() {
  const navigate = useNavigate();
  const [demoPick, setDemoPick] = useState(null);
  const { exams } = useExams();
  const { questions, userAnswers, submitted } = useSelector((state) => state.quiz);

  const stats = computeStats(loadHistory());
  const avgText = stats.avg === null ? '–' : `${stats.avg}%`;

  // Closest exam that is today or later
  const nextExam = exams
    .map((exam) => ({ ...exam, days: daysUntil(exam.date) }))
    .filter((exam) => exam.days >= 0)
    .sort((a, b) => a.days - b.days)[0];

  const mistakes = questions.filter((q, i) => userAnswers[i] !== q.answer).length;

  const metrics = [
    { icon: 'local_fire_department', color: 'bg-amber', value: plural(stats.streak, 'Day'), label: 'Daily Quiz Streak' },
    { icon: 'track_changes', color: 'bg-mint', value: avgText, label: 'Avg Score (All Quizzes)' },
    { icon: 'verified', color: 'bg-indigo', value: `${stats.count} ${stats.count === 1 ? 'Quiz' : 'Quizzes'}`, label: 'Completed on This Device' },
    {
      icon: 'hourglass_top', color: 'bg-red',
      value: nextExam ? (nextExam.days === 0 ? 'Today' : plural(nextExam.days, 'Day')) : 'None',
      label: nextExam ? nextExam.title : 'No upcoming exams',
    },
  ];

  return (
    <div className="stack-lg">
      {/* Hero */}
      <section className="card soft big stack-lg">
        <div className="split">
          <div className="stack">
            <span className="chip" style={{ alignSelf: 'flex-start' }}>
              <span className="eyebrow">PrepWise AI</span>
              <span className="muted">• Powered by Google Gemini</span>
            </span>
            <h1 className="hero-title">
              Turn messy lecture notes into <span className="text-indigo">high-scoring quizzes</span> in seconds.
            </h1>
            <p className="lead">
              Upload lecture PDFs, text notes or photos of study sheets. PrepWise turns them into
              multiple-choice quizzes with an explanation for every answer.
            </p>
            <div className="row" style={{ gap: '1rem' }}>
              <Button variant="primary" className="btn-big" onClick={() => navigate('/generate')}>⚡ Generate a Quiz</Button>
              <Button className="btn-big" onClick={() => navigate('/subjects')}>📚 Practice by Subject</Button>
            </div>
            <p className="muted small">
              <strong>{subjects.length} subjects</strong> with {questionCount} ready-made questions, plus quizzes from your own notes.
            </p>
          </div>

          {/* "Try one" demo question */}
          <div className="card stack">
            <div className="row between">
              <div>
                <h3 className="h3">{demoSubject.title}</h3>
                <span className="muted small">{demoSubject.category}</span>
              </div>
              <span className="chip flat bg-mint">{demoSubject.questions.length} Qs</span>
            </div>
            <div className="well">
              <span className="eyebrow text-indigo">Try one</span>
              <p>{demoQuestion.question}</p>
            </div>
            <div className="stack-sm" role="radiogroup" aria-label="Sample question answers">
              {demoQuestion.options.map((option, i) => (
                <button
                  key={option}
                  role="radio"
                  aria-checked={demoPick === option}
                  className={`option ${demoPick === option ? 'selected' : ''}`}
                  onClick={() => setDemoPick(option)}
                >
                  <span className="letter">{String.fromCharCode(65 + i)}</span>
                  {option}
                </button>
              ))}
            </div>
            <p className="text-green small">
              {/* Conditional rendering with the ternary operator */}
              {!demoPick ? 'Tap an answer' : demoPick === demoQuestion.answer ? '✅ Correct!' : `❌ Answer: ${demoQuestion.answer}`}
            </p>
            <div className="row between small">
              <span>🔥 {stats.streak}-day streak</span>
              <span>🎯 {avgText} average</span>
            </div>
          </div>
        </div>

        {/* Personal stats */}
        <div className="grid-4">
          {metrics.map((m) => (
            <div key={m.label} className="card hover row" style={{ padding: '1rem' }}>
              <span className={`circle ${m.color}`}><span className="icon">{m.icon}</span></span>
              <div>
                <div className="h3">{m.value}</div>
                <div className="muted small">{m.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Upload teaser */}
      <section className="card big row between" style={{ gap: '1.5rem' }}>
        <div className="stack-sm" style={{ maxWidth: '36rem' }}>
          <span className="eyebrow text-indigo">Direct Conversion</span>
          <h2 className="title">Try dropping this week's hardest slide deck</h2>
          <p className="muted">Upload lecture notes as a PDF, a text file or a photo. Gemini writes questions only from your material.</p>
        </div>
        <button className="well dropzone" onClick={() => navigate('/generate')}>
          <span className="circle"><span className="icon text-green">cloud_upload</span></span>
          <strong>Drag &amp; Drop PDFs, Text or Photos</strong>
          <span className="muted small">PDF, TXT, PNG, JPG or WEBP up to 15MB</span>
        </button>
      </section>

      {/* Photos */}
      <section className="grid-2">
        <div className="card big photo"><img src="/images/study-lounge.jpg" alt="Student studying with quiz cards on a tablet" /></div>
        <div className="card big photo"><img src="/images/study-desk.jpg" alt="Study desk with notebooks and a tablet showing flashcards" /></div>
      </section>

      {/* How it works */}
      <section className="stack">
        <div>
          <span className="eyebrow">Simple 3-Step Workflow</span>
          <h2 className="title">Designed to cure study fatigue.</h2>
        </div>
        <div className="grid-3">
          {steps.map((step, i) => (
            <div key={step.title} className="card big hover stack">
              <div className="row between">
                <span className={`circle ${step.color}`}>{i + 1}</span>
                <span className="icon">{step.icon}</span>
              </div>
              <h3 className="subtitle">{step.title}</h3>
              <p className="muted">{step.text}</p>
              <div className="well small">✔ {step.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="stack">
        <div>
          <span className="eyebrow text-indigo">What PrepWise Does</span>
          <h2 className="title">Tools that turn your notes into practice.</h2>
        </div>
        <div className="grid-2">
          <div className="card big stack">
            <div className="row between">
              <span className="circle"><span className="icon text-green">tune</span></span>
              <span className="chip flat bg-indigo">3 Levels</span>
            </div>
            <h3 className="subtitle">Adaptive Question Generator</h3>
            <p className="muted">Pick Easy, Medium or Hard, choose how many questions you want, and optionally name a focus topic.</p>
          </div>

          <div className="card big stack">
            <div className="row between">
              <span className="circle"><span className="icon text-indigo">menu_book</span></span>
              <span className="chip flat bg-mint">{subjects.length} Subjects</span>
            </div>
            <h3 className="subtitle">Ready-Made Subject Quizzes</h3>
            <p className="muted">No notes handy? Practise {questionCount} hand-written questions from the built-in library.</p>
            <div className="row">
              {subjects.map((s) => (
                <button key={s.key} className="chip" onClick={() => navigate(`/subjects/${s.key}`)}>{s.icon} {s.title}</button>
              ))}
            </div>
          </div>

          <div className="card big stack">
            <div className="row between">
              <span className="circle"><span className="icon text-red">replay</span></span>
              <span className="chip flat bg-red">Last Quiz</span>
            </div>
            <h3 className="subtitle">Mistake Review</h3>
            <p className="muted">After every quiz you see each question you missed, the right answer and why it is right.</p>
            <div className="row between well">
              <span className="small">{submitted ? `Mistakes in your last quiz: ${mistakes} of ${questions.length}` : 'No quiz submitted yet'}</span>
              <button className="chip" onClick={() => navigate(submitted ? '/result' : '/generate')}>
                {submitted ? 'Review Mistakes' : 'Take a Quiz'}
              </button>
            </div>
          </div>

          <div className="card big stack">
            <div className="row between">
              <span className="circle"><span className="icon text-green">analytics</span></span>
              <span className="chip flat bg-mint">This Device</span>
            </div>
            <h3 className="subtitle">Score Tracker</h3>
            <p className="muted">Every quiz you submit is saved in this browser, so your average score and daily streak build up.</p>
            <div className="row between small">
              <strong>{stats.count ? `Average score: ${stats.avg}%` : 'No scores yet'}</strong>
              <span className="text-green">{stats.count} quizzes</span>
            </div>
            <div className="progress"><div className="progress-bar" style={{ width: `${stats.avg ?? 0}%` }} /></div>
          </div>
        </div>
      </section>

      {/* Final call to action */}
      <section className="card big stack text-center" style={{ alignItems: 'center' }}>
        <span className="circle lg"><span className="icon text-indigo" style={{ fontSize: 32 }}>school</span></span>
        <h2 className="title">Ready to transform your study routine tonight?</h2>
        <p className="lead">Upload your own notes, or try the built-in sample quiz with no setup at all.</p>
        <div className="row center" style={{ gap: '1rem' }}>
          <Button variant="primary" className="btn-big" onClick={() => navigate('/generate')}>⚡ Launch Instant Quiz Now</Button>
          <Button className="btn-big" onClick={() => navigate('/subjects')}>Explore {subjects.length} Subjects</Button>
        </div>
      </section>
    </div>
  );
}

export default Home;
