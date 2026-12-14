const steps = [
  { title: 'Upload Study Material', text: 'Select your PDF, image, or text file containing lecture notes.' },
  { title: 'AI Analysis', text: 'Our Node.js backend sends your material to Google Gemini.' },
  { title: 'Generate MCQs', text: 'The AI returns multiple-choice questions with explanations.' },
  { title: 'Attempt Quiz', text: 'Solve the questions one by one; your answers are tracked in state.' },
  { title: 'Results & Review', text: 'See your score, the correct options and an explanation for each one.' },
];

function About() {
  return (
    <div className="stack-lg" style={{ maxWidth: '56rem', margin: '0 auto' }}>
      <h1 className="title text-center">About PrepWise</h1>

      <section className="card big stack-sm">
        <h2 className="subtitle">What is PrepWise?</h2>
        <p className="muted">
          PrepWise is a student-focused AI quiz generator that turns study notes, PDF documents and images into
          interactive multiple-choice questions, so students can test themselves and prepare for exams without
          writing flashcards by hand.
        </p>
      </section>

      <section className="stack">
        <h2 className="subtitle">How It Works</h2>
        <div className="grid-3">
          {steps.map((step, i) => (
            <div key={step.title} className="card stack-sm">
              <span className="circle bg-indigo">{i + 1}</span>
              <h3 className="h3">{step.title}</h3>
              <p className="muted small">{step.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
