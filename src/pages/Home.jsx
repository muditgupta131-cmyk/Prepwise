import React from 'react';
import { useNavigate } from 'react-router-dom';
import FeatureCard from '../components/FeatureCard';
import Button from '../components/Button';

// Home Page Component
function Home() {
  const navigate = useNavigate();

  const handleStartGenerating = () => {
    navigate('/generate');
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">
            <span className="badge-dot"></span> Powered by PrepWise AI Core
          </span>
          <h1 className="hero-heading">
            Turn Your Notes Into <span className="highlight-text-emerald">Smart Quizzes</span> with <span className="highlight-text-yellow">AI</span>
          </h1>
          <p className="hero-subheading">
            Upload your lecture notes, textbook PDFs, or handwritten photos. PrepWise automatically extracts key concepts and generates practice MCQs in seconds.
          </p>
          <div className="hero-cta-group">
            <Button
              text="Generate Practice Quiz"
              onClick={handleStartGenerating}
              variant="primary"
            />
            <Button
              text="Learn How It Works ↓"
              onClick={() => {
                document.getElementById('usecases-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              variant="outline"
            />
          </div>
        </div>
      </section>

      {/* Live Impact Stats Bar */}
      <section className="stats-bar">
        <div className="stat-card">
          <span className="stat-number">100%</span>
          <span className="stat-title">Source Bound</span>
          <span className="stat-desc">Questions generated ONLY from your notes</span>
        </div>
        <div className="stat-card border-accent-yellow">
          <span className="stat-number color-yellow">PDF & Image</span>
          <span className="stat-title">Multimodal Support</span>
          <span className="stat-desc">Parses text, PDFs & photos of notes</span>
        </div>
        <div className="stat-card border-accent-red">
          <span className="stat-number color-red">Instant</span>
          <span className="stat-title">Detailed Feedback</span>
          <span className="stat-desc">Score, breakdown & explanations</span>
        </div>
      </section>

      {/* Primary Features Section */}
      <section className="features-section">
        <h2 className="section-title">
          Three Simple Steps to <span className="highlight-text-emerald">Master Any Topic</span>
        </h2>
        <div className="features-grid">
          <FeatureCard
            icon="📤"
            title="1. Upload Material"
            description="Select any PDF document, text file, or photo of handwritten lecture notes."
          />
          <FeatureCard
            icon="🤖"
            title="2. AI Processing Engine"
            description="Our backend analyzes the material using AI to generate custom MCQs strictly from your content."
          />
          <FeatureCard
            icon="🎯"
            title="3. Attempt & Review"
            description="Solve the quiz one question at a time, check your score, and review detailed explanations."
          />
        </div>
      </section>

      {/* Detailed Usecases Section */}
      <section id="usecases-section" className="usecases-section">
        <div className="section-header">
          <span className="section-subtitle">PRACTICAL ACADEMIC APPLICATIONS</span>
          <h2 className="section-title">Built for Real Student Workflows</h2>
          <p className="section-description">
            PrepWise is tailored for high-efficiency study routines, midterm prep, and active recall practice.
          </p>
        </div>

        <div className="usecases-grid">
          <div className="usecase-card">
            <div className="usecase-header">
              <span className="usecase-icon">📚</span>
              <span className="usecase-tag tag-emerald">Midterm Prep</span>
            </div>
            <h3>Exam & Lecture Revision</h3>
            <p>
              Upload dense 50-page PDF slides before exams. PrepWise isolates key formulas, definitions, and theories into quick 10-question practice quizzes.
            </p>
          </div>

          <div className="usecase-card">
            <div className="usecase-header">
              <span className="usecase-icon">✍️</span>
              <span className="usecase-tag tag-yellow">Camera Upload</span>
            </div>
            <h3>Handwritten Notebook Photos</h3>
            <p>
              Snap a photo of your handwritten notebook or whiteboard using your phone. Our AI parses the image and converts handwritten notes into interactive MCQs.
            </p>
          </div>

          <div className="usecase-card">
            <div className="usecase-header">
              <span className="usecase-icon">🔍</span>
              <span className="usecase-tag tag-red">Active Recall</span>
            </div>
            <h3>Identify Knowledge Gaps</h3>
            <p>
              Don't just re-read notes passively. Test yourself to immediately discover which concepts you misunderstood with instant step-by-step explanations.
            </p>
          </div>

          <div className="usecase-card">
            <div className="usecase-header">
              <span className="usecase-icon">⏱️</span>
              <span className="usecase-tag tag-blue">Last-Minute Prep</span>
            </div>
            <h3>Quick 5-Minute Assessments</h3>
            <p>
              Short on time? Generate a rapid 5-question check while riding the bus or waiting for class to begin.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="cta-banner-content">
          <h2>Ready to Test Your Knowledge?</h2>
          <p>Upload your document or test our built-in offline sample quiz right now.</p>
          <Button
            text="Start Quiz Generation Now →"
            onClick={handleStartGenerating}
            variant="primary"
          />
        </div>
      </section>
    </div>
  );
}

export default Home;
