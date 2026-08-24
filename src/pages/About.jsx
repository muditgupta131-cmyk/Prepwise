import React from 'react';

// About Page Component
function About() {
  return (
    <div className="about-page">
      <div className="about-container">
        <h1 className="page-title">About PrepWise</h1>

        {/* Section 1: What is PrepWise? */}
        <section className="about-section">
          <h2>What is PrepWise?</h2>
          <p>
            PrepWise is a student-focused AI quiz generator that converts study notes, PDF documents, and images 
            into interactive practice multiple-choice questions (MCQs). It helps students quickly test their comprehension 
            and prepare effectively for exams without spending hours manually creating flashcards.
          </p>
        </section>

        {/* Section 2: How it Works */}
        <section className="about-section">
          <h2>How It Works</h2>
          <div className="workflow-steps">
            <div className="step-card">
              <div className="step-num">1</div>
              <h4>Upload Study Material</h4>
              <p>Select your PDF, image, or text file containing lecture notes or study topics.</p>
            </div>
            <div className="step-card">
              <div className="step-num">2</div>
              <h4>AI Analysis Engine</h4>
              <p>Our Node.js backend processes your material securely using AI algorithms.</p>
            </div>
            <div className="step-card">
              <div className="step-num">3</div>
              <h4>Generate MCQs</h4>
              <p>The AI parses the content and extracts structured MCQs with explanations.</p>
            </div>
            <div className="step-card">
              <div className="step-num">4</div>
              <h4>Attempt Quiz</h4>
              <p>Solve the questions one by one with real-time state tracking.</p>
            </div>
            <div className="step-card">
              <div className="step-num">5</div>
              <h4>Instant Results & Review</h4>
              <p>View your final score, percentage, correct options, and detailed explanations.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
