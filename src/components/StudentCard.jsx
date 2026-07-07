import React from 'react';
import { Link } from 'react-router-dom';

function StudentCard({ student }) {
  return (
    <Link to={`/student/${student.id}`} className="student-card">
      <h3 className="student-name">{student.name}</h3>
      <div className="student-info">
        <span className="info-label">Course</span>
        <span className="info-value">{student.course}</span>
      </div>
      <div className="student-info">
        <span className="info-label">Email</span>
        <span className="info-value">{student.email}</span>
      </div>
    </Link>
  );
}

export default StudentCard;
