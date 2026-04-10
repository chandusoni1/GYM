import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

const ExerciseCard = ({ exercise, index, isFavorited, onToggleFavorite }) => {
  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(exercise._id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <div className="exercise-card">
        <div className="exercise-card-image">
          <img src={exercise.image} alt={exercise.name} loading="lazy" />
          <div className="image-overlay" />
          {onToggleFavorite && (
            <button
              className={`favorite-btn ${isFavorited ? 'active' : ''}`}
              onClick={handleFavorite}
              aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
            >
              {isFavorited ? <FaHeart /> : <FaRegHeart />}
            </button>
          )}
        </div>
        <div className="exercise-card-body">
          <div className="exercise-card-meta">
            <span className={`difficulty-badge ${exercise.difficulty.toLowerCase()}`}>
              {exercise.difficulty}
            </span>
            <span className="category-tag">{exercise.category}</span>
          </div>
          <h3 className="exercise-card-name">{exercise.name}</h3>
          <p className="exercise-card-desc">{exercise.description}</p>
          <div className="exercise-card-footer">
            <div className="exercise-card-stats">
              <span>🔄 {exercise.sets} sets</span>
              <span>🔢 {exercise.reps} reps</span>
            </div>
            <Link to={`/exercise/${exercise._id}`} className="btn btn-primary btn-sm">
              View Details <FiArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ExerciseCard;
