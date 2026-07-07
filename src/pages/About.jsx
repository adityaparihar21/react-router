import React from 'react';

function About() {
  return (
    <div className="main-content">
      <h1 className="page-title">About Us</h1>
      <p className="page-description">
        The Student Portal is designed to streamline the educational experience by providing a centralized hub for all student-related information and activities. Our mission is to empower both students and educators with cutting-edge tools.
      </p>
      <div style={{ maxWidth: '800px', width: '100%', background: 'var(--card-bg)', border: '2px solid var(--card-border)', padding: '2rem' }}>
        <h2 style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontFamily: 'var(--font-display)', fontSize: '2rem', textTransform: 'uppercase' }}>Our Core Values</h2>
        <ul style={{ color: 'var(--text-secondary)', listStylePosition: 'inside', lineHeight: '1.8' }}>
          <li>Excellence in Education</li>
          <li>Innovation and Growth</li>
          <li>Community and Collaboration</li>
          <li>Integrity and Transparency</li>
        </ul>
      </div>
    </div>
  );
}

export default About;
