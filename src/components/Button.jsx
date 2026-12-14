// Reusable button. variant: 'soft' | 'primary' | 'secondary'
// Any other prop (onClick, disabled, type...) is passed straight to <button>.
function Button({ children, variant = 'soft', className = '', ...props }) {
  return (
    <button type="button" className={`btn btn-${variant} ${className}`} {...props}>
      {children}
    </button>
  );
}

export default Button;
