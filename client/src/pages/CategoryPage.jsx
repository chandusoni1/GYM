import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ExerciseCard from '../components/ExerciseCard';
import { getExercises, getFavoriteIds, addFavorite, removeFavorite } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { GiChestArmor, GiBackPain, GiLeg, GiMuscularTorso, GiAbdominalArmor } from 'react-icons/gi';

const categoryIcons = {
  Chest: <GiChestArmor />,
  Back: <GiBackPain />,
  Legs: <GiLeg />,
  Arms: <GiMuscularTorso />,
  Abs: <GiAbdominalArmor />
};

const categoryDescriptions = {
  Chest: 'Build a powerful chest with pressing and fly movements that target your pectoral muscles.',
  Back: 'Develop a wide, thick back with pulling exercises targeting lats, traps, and rhomboids.',
  Legs: 'Build strong, powerful legs with compound and isolation movements for total lower body development.',
  Arms: 'Sculpt impressive arms with targeted bicep and tricep exercises for size and definition.',
  Abs: 'Carve a strong, defined core with exercises targeting all areas of your abdominal muscles.'
};

const allCategories = ['Chest', 'Back', 'Legs', 'Arms', 'Abs'];

const CategoryPage = () => {
  const { name } = useParams();
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [favoriteIds, setFavoriteIds] = useState([]);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchExercises();
  }, [name, isAuthenticated]);

  const fetchExercises = async () => {
    setLoading(true);
    try {
      const res = await getExercises({ category: name });
      setExercises(res.data);

      if (isAuthenticated) {
        try {
          const favRes = await getFavoriteIds();
          setFavoriteIds(favRes.data);
        } catch (e) {}
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = async (exerciseId) => {
    if (!isAuthenticated) return;
    try {
      if (favoriteIds.includes(exerciseId)) {
        await removeFavorite(exerciseId);
        setFavoriteIds(prev => prev.filter(id => id !== exerciseId));
      } else {
        await addFavorite(exerciseId);
        setFavoriteIds(prev => [...prev, exerciseId]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredExercises = filter === 'All'
    ? exercises
    : exercises.filter(ex => ex.difficulty === filter);

  return (
    <div>
      <div className="container">
        <div className="category-page-header">
          <motion.div
            className="category-header-icon"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            {categoryIcons[name] || <GiMuscularTorso />}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {name} Exercises
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {categoryDescriptions[name] || `Explore all ${name} exercises`}
          </motion.p>

          {/* Category navigation */}
          <div className="filter-bar" style={{ marginTop: 24 }}>
            {allCategories.map(cat => (
              <Link
                key={cat}
                to={`/category/${cat}`}
                className={`filter-btn ${cat === name ? 'active' : ''}`}
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>

        {/* Difficulty filter */}
        <div className="filter-bar">
          {['All', 'Beginner', 'Intermediate', 'Advanced'].map(level => (
            <button
              key={level}
              className={`filter-btn ${filter === level ? 'active' : ''}`}
              onClick={() => setFilter(level)}
            >
              {level}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="spinner" />
          </div>
        ) : filteredExercises.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🏋️</div>
            <h3>No exercises found</h3>
            <p>Try a different difficulty filter</p>
          </div>
        ) : (
          <div className="exercises-grid" style={{ paddingBottom: 80 }}>
            {filteredExercises.map((exercise, index) => (
              <ExerciseCard
                key={exercise._id}
                exercise={exercise}
                index={index}
                isFavorited={favoriteIds.includes(exercise._id)}
                onToggleFavorite={isAuthenticated ? handleToggleFavorite : null}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
