import { Link } from 'react-router-dom';

// 404 page: unknown URLs (path="*") and unknown subject ids
function NotFound() {
  return (
    <div className="card big stack text-center" style={{ maxWidth: '32rem', margin: '0 auto', alignItems: 'center' }}>
      <h1 className="title">404 — Page Not Found</h1>
      <p className="muted">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">Go to Home</Link>
    </div>
  );
}

export default NotFound;
