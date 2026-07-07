import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="not-found-container">
      <h1 className="error-code">404</h1>
      <h2 className="page-title" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Page Not Found</h2>
      <p className="page-description" style={{ marginBottom: '2rem' }}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link to="/" className="btn primary">Return Home</Link>
    </div>
  );
}

export default NotFound;
