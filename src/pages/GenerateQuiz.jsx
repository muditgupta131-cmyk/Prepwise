import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import FileUpload from '../components/FileUpload';
import Button from '../components/Button';
import { sampleQuiz } from '../data/sampleQuiz';
import { startQuiz } from '../store/quizSlice';

const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15MB, same limit shown in FileUpload

// GenerateQuiz Page Component
function GenerateQuiz() {
  // Local component state
  const [selectedFile, setSelectedFile] = useState(null);
  const [numQuestions, setNumQuestions] = useState(5);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Handle file input change
  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file && file.size > MAX_FILE_SIZE) {
      setSelectedFile(null);
      setErrorMessage('File is too large. Please upload a file under 15MB.');
    } else if (file) {
      setSelectedFile(file);
      setErrorMessage('');
    }
  };

  // Handle dropdown change for question count
  const handleNumQuestionsChange = (event) => {
    setNumQuestions(parseInt(event.target.value));
  };

  // Form submit handler to generate quiz via backend
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedFile) {
      setErrorMessage('Please select a PDF document, image, or text file first.');
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    // Prepare FormData to send file and question count to Express backend
    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('numQuestions', numQuestions);

    try {
      const response = await fetch('/api/generate-quiz', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success && Array.isArray(data.questions)) {
        dispatch(startQuiz(data.questions));
        setIsLoading(false);
        navigate('/quiz');
      } else {
        setErrorMessage(data.error || 'Unable to generate questions. Please try again.');
        setIsLoading(false);
      }
    } catch (error) {
      console.error('Fetch error:', error);
      setErrorMessage('Backend server error. Please ensure node server.js is running.');
      setIsLoading(false);
    }
  };

  // Demo mode handler using offline sample questions
  const handleUseSampleQuiz = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const questionsToUse = sampleQuiz.slice(0, numQuestions);
    dispatch(startQuiz(questionsToUse));
    navigate('/quiz');
  };

  return (
    <div className="generate-page">
      <div className="generate-card">
        <h1 className="page-title">Generate Your Practice Quiz</h1>
        <p className="page-subtitle">
          Upload your lecture notes (PDF/Image/Text), choose question count, and let PrepWise AI generate custom MCQs.
        </p>

        {/* Error Alert Box */}
        {errorMessage && (
          <div className="alert-box error">
            <span className="alert-icon">⚠️</span>
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Loading Spinner */}
        {isLoading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p className="loading-text">Generating your quiz...</p>
            <p className="loading-subtext">Analyzing study material & constructing MCQs...</p>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit} className="generate-form">
            <FileUpload
              selectedFile={selectedFile}
              onFileSelect={handleFileSelect}
              numQuestions={numQuestions}
              onNumQuestionsChange={handleNumQuestionsChange}
            />

            <div className="form-actions">
              <Button
                text="Generate Quiz"
                type="submit"
                variant="primary"
                disabled={isLoading}
              />
              <Button
                text="Use Sample Quiz (Demo Mode)"
                type="button"
                onClick={handleUseSampleQuiz}
                variant="outline"
              />
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default GenerateQuiz;
