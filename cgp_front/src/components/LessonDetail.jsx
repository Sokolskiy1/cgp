import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const LessonDetail = () => {
  const { id } = useParams();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        const response = await fetch(`http://127.0.0.1:8000/api/lessons/${id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch lesson');
        }
        const data = await response.json();
        setLesson(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchLesson();
  }, [id]);

  if (loading) {
    return (
      <div className="lesson-detail">
        <Link to="/">
          <button className="back-button">← Назад к списку уроков</button>
        </Link>
        <h1>Урок {id}</h1>
        <p>Загрузка урока...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="lesson-detail">
        <Link to="/">
          <button className="back-button">← Назад к списку уроков</button>
        </Link>
        <h1>Урок {id}</h1>
        <p>Ошибка загрузки урока: {error}</p>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="lesson-detail">
        <Link to="/">
          <button className="back-button">← Назад к списку уроков</button>
        </Link>
        <h1>Урок {id}</h1>
        <p>Урок не найден</p>
      </div>
    );
  }

  return (
    <div className="lesson-detail">
      <Link to="/">
        <button className="back-button">← Назад к списку уроков</button>
      </Link>

      <h1>{lesson.title}</h1>

      <div className="lesson-content">
        <div className="lesson-video">
          <iframe
            width="560"
            height="315"
            src={lesson.url.replace('watch?v=', 'embed/')}
            title={lesson.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <div className="lesson-instructions">
          <h2>Инструкции</h2>
          <p>{lesson.instructions}</p>
        </div>
      </div>
    </div>
  );
};

export default LessonDetail;
