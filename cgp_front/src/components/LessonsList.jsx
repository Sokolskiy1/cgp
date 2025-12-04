import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const LessonsList = () => {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLessons = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/lessons');
        if (!response.ok) {
          throw new Error('Failed to fetch lessons');
        }
        const data = await response.json();
        setLessons(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchLessons();
  }, []);

  if (loading) {
    return (
      <div className="lessons-list">
        <h1>Список уроков</h1>
        <p>Загрузка уроков...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="lessons-list">
        <h1>Список уроков</h1>
        <p>Ошибка загрузки уроков: {error}</p>
      </div>
    );
  }

  return (
    <div className="lessons-list">
      <h1>Список видеоматериалов</h1>
      <p>Проверьте работу vpn/обхода для корректной работы youtube</p>

      <div className="lessons-grid">
        {lessons.map(lesson => (
          <div key={lesson.id} className="lesson-card">
            <h3>{lesson.title}</h3>
            <p>{lesson.instructions}</p>
            <Link to={`/lessons/${lesson.id}`}>
              <button>Посмотреть урок</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LessonsList;
