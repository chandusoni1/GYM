import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiZap } from 'react-icons/fi';
import { getCategories, getExercises } from '../services/api';

const Hero = () => {
  const [stats, setStats] = useState({ exercises: 0, categories: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [catRes, exRes] = await Promise.all([
          getCategories(),
          getExercises()
        ]);
        setStats({
          exercises: exRes.data.length,
          categories: catRes.data.length
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  // Generate particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 6 + 2,
    left: Math.random() * 100,
    delay: Math.random() * 15,
    duration: Math.random() * 10 + 15
  }));

  return (
    <section className="hero" id="hero">
      <div className="hero-bg" />

      <div className="hero-particles">
        {particles.map(p => (
          <span
            key={p.id}
            className="particle"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`
            }}
          />
        ))}
      </div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <FiZap /> Your Personal Fitness Companion
        </motion.div>

        <h1 className="hero-title">
          Transform Your Body<br />
          <span className="gradient-text">With FitForge</span>
        </h1>

        <p className="hero-subtitle">
          Access a complete library of exercises with detailed instructions,
          video guides, and professional tips. Build your workout, track your favorites,
          and crush your fitness goals.
        </p>

        <div className="hero-actions">
          <Link to="/category/Chest" className="btn btn-primary btn-lg">
            Explore Workouts <FiArrowRight />
          </Link>
          <Link to="/signup" className="btn btn-secondary btn-lg">
            Get Started Free
          </Link>
        </div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="hero-stat">
            <div className="stat-number">{stats.exercises}+</div>
            <div className="stat-label">Exercises</div>
          </div>
          <div className="hero-stat">
            <div className="stat-number">{stats.categories}</div>
            <div className="stat-label">Categories</div>
          </div>
          <div className="hero-stat">
            <div className="stat-number">HD</div>
            <div className="stat-label">Video Guides</div>
          </div>
          <div className="hero-stat">
            <div className="stat-number">100%</div>
            <div className="stat-label">Free Access</div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
