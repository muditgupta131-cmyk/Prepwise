import React from 'react';
import { Link } from 'react-router-dom';

// 404 page for unknown routes (path="*") and invalid subject ids
function NotFound() {
  return (
    <div className="no-quiz-container">
      <h2>404 — Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">Go to Home</Link>
    </div>
  );
}

export default NotFound;
