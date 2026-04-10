import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart } from 'react-icons/fi';
import ExerciseCard from '../components/ExerciseCard';
import { getFavorites, removeFavorite } from '../services/api';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const res = await getFavorites();
      setFavorites(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (exerciseId) => {
    try {
      await removeFavorite(exerciseId);
      setFavorites(prev => prev.filter(ex => ex._id !== exerciseId));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <FiHeart style={{ marginRight: 12, color: 'var(--accent)' }} />
          My Favorites
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Your saved exercises — quick access to your go-to workouts
        </motion.p>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner" />
        </div>
      ) : favorites.length === 0 ? (
        <motion.div
          className="empty-state"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="empty-icon">💔</div>
          <h3>No favorites yet</h3>
          <p>Start exploring exercises and save the ones you love!</p>
          <Link to="/category/Chest" className="btn btn-primary">
            Explore Exercises
          </Link>
        </motion.div>
      ) : (
        <div className="exercises-grid" style={{ paddingBottom: 80 }}>
          {favorites.map((exercise, index) => (
            <ExerciseCard
              key={exercise._id}
              exercise={exercise}
              index={index}
              isFavorited={true}
              onToggleFavorite={handleRemoveFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
