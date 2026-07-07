import React from 'react';

function Contact() {
  return (
    <div className="main-content">
      <h1 className="page-title">Contact Us</h1>
      <p className="page-description">
        Have questions or need support? Reach out to our team through the following channels.
      </p>
      <div style={{ maxWidth: '600px', width: '100%', background: 'var(--card-bg)', border: '2px solid var(--card-border)', padding: '3rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <h3 style={{ color: 'var(--accent-color)', fontFamily: 'var(--font-display)', fontSize: '1.5rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Email</h3>
          <p style={{ color: 'var(--text-primary)' }}>support@studentportal.edu</p>
        </div>
        <div>
          <h3 style={{ color: 'var(--accent-color)', fontFamily: 'var(--font-display)', fontSize: '1.5rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Phone</h3>
          <p style={{ color: 'var(--text-primary)' }}>+91 98765 43210</p>
        </div>
        <div>
          <h3 style={{ color: 'var(--accent-color)', fontFamily: 'var(--font-display)', fontSize: '1.5rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Address</h3>
          <p style={{ color: 'var(--text-primary)' }}>45 Rajpur Road<br/>Clock Tower Area<br/>Dehradun, Uttarakhand 248001</p>
        </div>
        <button className="btn primary" style={{ marginTop: '1rem' }}>Send a Message</button>
      </div>
    </div>
  );
}

export default Contact;
