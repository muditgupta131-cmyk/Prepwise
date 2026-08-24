import React from 'react';

// Reusable Button component that accepts text, click handler, variant, and type as props
function Button({ text, onClick, type = 'button', variant = 'primary', disabled = false, className = '' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant} ${className}`}
    >
      {text}
    </button>
  );
}

export default Button;
