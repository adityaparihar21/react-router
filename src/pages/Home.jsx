import React from 'react';

function Home() {
  return (
    <div className="main-content">
      <h1 className="page-title">Welcome to Student Portal</h1>
      <p className="page-description">
        Your one-stop destination for managing student records, tracking progress, and staying connected. Navigate through the portal using the top navigation bar.
      </p>
      <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop" alt="Students" style={{ width: '100%', maxWidth: '800px', height: 'auto', border: '2px solid var(--accent-color)' }} />
    </div>
  );
}

export default Home;
