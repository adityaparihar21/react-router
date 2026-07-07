import React, { useState } from 'react';
import StudentCard from '../components/StudentCard';
import { studentsData } from '../data/studentsData';

function Students() {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter students based on the search query (case-insensitive)
  const filteredStudents = studentsData.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="main-content">
      <h1 className="page-title">Student Directory</h1>
      <p className="page-description">
        Browse the list of currently enrolled students. Click on a student card to view their complete details and enrollment status.
      </p>

      {/* Search Bar */}
      <div style={{ marginBottom: '2.5rem', width: '100%', maxWidth: '800px' }}>
        <input
          type="text"
          placeholder="Search for a student by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: '100%',
            padding: '1rem 1.5rem',
            fontSize: '1.1rem',
            fontFamily: 'var(--font-body)',
            background: 'var(--card-bg)',
            border: '2px solid var(--card-border)',
            color: 'var(--text-primary)',
            borderRadius: '8px',
            outline: 'none',
            transition: 'border-color 0.2s ease',
          }}
          onFocus={(e) => e.target.style.borderColor = 'var(--accent-color)'}
          onBlur={(e) => e.target.style.borderColor = 'var(--card-border)'}
        />
      </div>
      
      {/* Student Grid */}
      <div className="students-grid">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))
        ) : (
          <div style={{ 
            gridColumn: '1 / -1', 
            textAlign: 'center', 
            padding: '3rem',
            background: 'var(--card-bg)',
            border: '1.5px dashed var(--line)',
            borderRadius: '8px'
          }}>
            <h3 style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: '0.5rem' }}>No Students Found</h3>
            <p style={{ color: 'var(--text-secondary)' }}>We couldn't find any student matching "{searchQuery}".</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Students;
