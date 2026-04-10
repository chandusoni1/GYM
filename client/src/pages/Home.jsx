import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import Hero from '../components/Hero';
import CategoryCard from '../components/CategoryCard';
import ExerciseCard from '../components/ExerciseCard';
import { getCategories, getExercises, getFavoriteIds } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchData();
  }, [isAuthenticated]);

  const fetchData = async () => {
    try {
      const [catRes, exRes] = await Promise.all([
        getCategories(),
        getExercises()
      ]);
      setCategories(catRes.data);

      // Pick 6 random exercises as featured
      const shuffled = exRes.data.sort(() => 0.5 - Math.random());
      setFeatured(shuffled.slice(0, 6));

      if (isAuthenticated) {
        try {
          const favRes = await getFavoriteIds();
          setFavoriteIds(favRes.data);
        } catch (e) {
          // Not logged in or error
        }
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = async (exerciseId) => {
    if (!isAuthenticated) return;
    const { addFavorite, removeFavorite } = await import('../services/api');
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

  return (
    <div>
      <Hero />

      {/* Categories Section */}
      <section className="section" id="categories">
        <div className="container">
          <div className="section-header">
            <motion.span
              className="section-label"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              💪 Muscle Groups
            </motion.span>
            <motion.h2
              className="section-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Choose Your Focus
            </motion.h2>
            <motion.p
              className="section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Target specific muscle groups with our curated exercise library
            </motion.p>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="spinner" />
            </div>
          ) : (
            <div className="categories-grid">
              {categories.map((cat, index) => (
                <CategoryCard key={cat.name} category={cat} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Exercises Section */}
      <section className="section" style={{ paddingTop: 0 }} id="featured">
        <div className="container">
          <div className="section-header">
            <motion.span
              className="section-label"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              🔥 Featured
            </motion.span>
            <motion.h2
              className="section-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Popular Exercises
            </motion.h2>
            <motion.p
              className="section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Handpicked exercises to supercharge your routine
            </motion.p>
          </div>

          {!loading && (
            <div className="exercises-grid">
              {featured.map((exercise, index) => (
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
      </section>
    </div>
  );
};

export default Home;
