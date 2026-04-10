import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiClock, FiRepeat, FiLayers } from 'react-icons/fi';
import { FaHeart, FaRegHeart, FaLightbulb } from 'react-icons/fa';
import { getExerciseById, checkFavorite, addFavorite, removeFavorite, getExercises } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ExerciseCard from '../components/ExerciseCard';

const ExerciseDetail = () => {
  const { id } = useParams();
  const [exercise, setExercise] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('instructions');
  const [isFavorited, setIsFavorited] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchExercise();
    window.scrollTo(0, 0);
  }, [id]);

  const fetchExercise = async () => {
    setLoading(true);
    try {
      const res = await getExerciseById(id);
      setExercise(res.data);

      // Fetch related exercises from same category
      const relatedRes = await getExercises({ category: res.data.category });
      setRelated(relatedRes.data.filter(e => e._id !== id).slice(0, 3));

      // Check if favorited
      if (isAuthenticated) {
        try {
          const favRes = await checkFavorite(id);
          setIsFavorited(favRes.data.isFavorited);
        } catch (e) {}
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = async () => {
    if (!isAuthenticated) return;
    try {
      if (isFavorited) {
        await removeFavorite(id);
        setIsFavorited(false);
      } else {
        await addFavorite(id);
        setIsFavorited(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="loading-container" style={{ minHeight: '100vh' }}>
        <div className="spinner" />
      </div>
    );
  }

  if (!exercise) {
    return (
      <div className="container">
        <div className="empty-state" style={{ paddingTop: 200 }}>
          <h3>Exercise not found</h3>
          <Link to="/" className="btn btn-primary">Go Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="exercise-detail">
      <div className="container">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ marginBottom: 24 }}
        >
          <Link to={`/category/${exercise.category}`} className="btn btn-ghost">
            <FiArrowLeft /> Back to {exercise.category}
          </Link>
        </motion.div>

        {/* Hero image */}
        <motion.div
          className="exercise-detail-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <img src={exercise.image} alt={exercise.name} />
          <div className="hero-overlay" />
        </motion.div>

        {/* Header */}
        <div className="detail-header">
          <div>
            <h1 className="detail-title">{exercise.name}</h1>
            <div className="detail-badges">
              <span className={`difficulty-badge ${exercise.difficulty.toLowerCase()}`}>
                {exercise.difficulty}
              </span>
              <span className="category-tag">{exercise.category}</span>
            </div>
          </div>
          {isAuthenticated && (
            <button
              className={`btn ${isFavorited ? 'btn-primary' : 'btn-secondary'}`}
              onClick={handleToggleFavorite}
            >
              {isFavorited ? <FaHeart /> : <FaRegHeart />}
              {isFavorited ? 'Saved' : 'Save'}
            </button>
          )}
        </div>

        {/* Description */}
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7, marginBottom: 32 }}>
          {exercise.description}
        </p>

        {/* Info Cards */}
        <div className="detail-info-cards">
          <div className="info-card">
            <div className="info-label"><FiLayers style={{ marginRight: 4 }} /> Sets</div>
            <div className="info-value">{exercise.sets}</div>
          </div>
          <div className="info-card">
            <div className="info-label"><FiRepeat style={{ marginRight: 4 }} /> Reps</div>
            <div className="info-value">{exercise.reps}</div>
          </div>
          <div className="info-card">
            <div className="info-label"><FiClock style={{ marginRight: 4 }} /> Rest</div>
            <div className="info-value">{exercise.restTime}</div>
          </div>
        </div>

        {/* Muscles Worked */}
        <div style={{ marginBottom: 32 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 12 }}>
            Muscles Worked
          </h3>
          <div className="muscles-tags">
            {exercise.musclesWorked?.map((muscle, i) => (
              <span key={i} className="muscle-tag">{muscle}</span>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'instructions' ? 'active' : ''}`}
            onClick={() => setActiveTab('instructions')}
          >
            Instructions
          </button>
          <button
            className={`tab ${activeTab === 'video' ? 'active' : ''}`}
            onClick={() => setActiveTab('video')}
          >
            Video
          </button>
          <button
            className={`tab ${activeTab === 'tips' ? 'active' : ''}`}
            onClick={() => setActiveTab('tips')}
          >
            Tips
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'instructions' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              key="instructions"
            >
              <ol className="instructions-list">
                {exercise.instructions?.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </motion.div>
          )}

          {activeTab === 'video' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              key="video"
            >
              {exercise.videoUrl ? (
                <div className="video-container">
                  <iframe
                    src={exercise.videoUrl}
                    title={exercise.name}
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                </div>
              ) : (
                <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: 40 }}>
                  Video coming soon
                </p>
              )}
            </motion.div>
          )}

          {activeTab === 'tips' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              key="tips"
            >
              <ul className="tips-list">
                {exercise.tips?.map((tip, i) => (
                  <li key={i}>
                    <FaLightbulb className="tip-icon" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>

        {/* Related Exercises */}
        {related.length > 0 && (
          <section className="section" style={{ paddingBottom: 40 }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.5rem',
              fontWeight: 700,
              marginBottom: 24
            }}>
              More {exercise.category} Exercises
            </h2>
            <div className="exercises-grid">
              {related.map((ex, i) => (
                <ExerciseCard key={ex._id} exercise={ex} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ExerciseDetail;
