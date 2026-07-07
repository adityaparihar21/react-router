import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { studentsData } from '../data/studentsData';

function StudentDetails() {
  const { id } = useParams();
  
  // Find the student matching the ID parameter
  const student = studentsData.find(s => s.id === parseInt(id));

  if (!student) {
    return (
      <div className="main-content">
        <h1 className="page-title">Student Not Found</h1>
        <p className="page-description">The student ID you requested does not exist in our database.</p>
        <Link to="/students" className="btn primary">Back to Students</Link>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="student-details-container">
        <div className="student-details-header">
          <h1 className="student-name" style={{ fontSize: '3.5rem' }}>{student.name}</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginTop: '0.5rem' }}>ID: {student.id}</p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
          <div className="student-info">
            <span className="info-label">Enrolled Course</span>
            <span className="info-value" style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}>{student.course}</span>
          </div>
          <div className="student-info">
            <span className="info-label">Email Address</span>
            <span className="info-value" style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}>{student.email}</span>
          </div>
          <div className="student-info">
            <span className="info-label">Status</span>
            <span className="info-value">
              <span style={{ 
                display: 'inline-block', 
                padding: '0.25rem 0.75rem', 
                background: student.status === 'Active' ? 'var(--success)' : (student.status === 'Graduated' ? 'var(--warning)' : 'var(--danger)'),
                color: '#fff',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                fontSize: '0.8rem'
              }}>
                {student.status}
              </span>
            </span>
          </div>
          <div className="student-info">
            <span className="info-label">Enrollment Date</span>
            <span className="info-value" style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}>{student.enrolledDate}</span>
          </div>
        </div>
        
        <Link to="/students" className="btn primary">Back to Directory</Link>
      </div>
    </div>
  );
}

export default StudentDetails;
