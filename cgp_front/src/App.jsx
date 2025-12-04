import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LessonsList from './components/LessonsList';
import LessonDetail from './components/LessonDetail';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LessonsList />} />
          <Route path="/lessons/:id" element={<LessonDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
