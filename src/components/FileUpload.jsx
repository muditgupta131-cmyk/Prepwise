import React from 'react';

// FileUpload component renders dark-mode dropzone with PDF, Image & Text support
function FileUpload({ selectedFile, onFileSelect, numQuestions, onNumQuestionsChange }) {
  // Determine icon based on file extension
  const getFileIcon = (fileName) => {
    if (!fileName) return '📄';
    const ext = fileName.split('.').pop().toLowerCase();
    if (['png', 'jpg', 'jpeg', 'webp', 'gif'].includes(ext)) return '🖼️';
    if (ext === 'pdf') return '📕';
    return '📄';
  };

  return (
    <div className="file-upload-container">
      {/* File Upload Box */}
      <div className="upload-box">
        <input
          type="file"
          id="study-file-input"
          accept="image/*,.pdf,.txt,.png,.jpg,.jpeg,.webp"
          onChange={onFileSelect}
          className="file-input-hidden"
        />
        <label htmlFor="study-file-input" className="upload-label">
          <div className="upload-icon">
            {selectedFile ? getFileIcon(selectedFile.name) : '📄'}
          </div>
          <p className="upload-text">
            <strong>Click to select</strong> or drag & drop your study material
          </p>
          <p className="upload-subtext">
            Supports PDF documents, images of notes (PNG, JPG, WEBP), and TXT (Max 15MB)
          </p>
        </label>

        {/* Display selected file info */}
        {selectedFile && (
          <div className="selected-file-info">
            <span className="file-icon">{getFileIcon(selectedFile.name)}</span>
            <span className="file-name">{selectedFile.name}</span>
            <span className="file-size">({(selectedFile.size / 1024).toFixed(1)} KB)</span>
          </div>
        )}
      </div>

      {/* Number of Questions Selection Dropdown */}
      <div className="questions-count-group">
        <label htmlFor="num-questions-select" className="count-label">
          Number of Questions to Generate:
        </label>
        <select
          id="num-questions-select"
          value={numQuestions}
          onChange={onNumQuestionsChange}
          className="count-select"
        >
          <option value={5}>5 Questions (Quick Check)</option>
          <option value={10}>10 Questions (Standard Test)</option>
          <option value={15}>15 Questions (Deep Exam Prep)</option>
        </select>
      </div>
    </div>
  );
}

export default FileUpload;
