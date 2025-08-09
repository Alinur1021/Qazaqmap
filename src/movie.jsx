import React from 'react';
import './App.css';

function Movie({ title, description }) {
  return (
    <div className="movie-card">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default Movie;
