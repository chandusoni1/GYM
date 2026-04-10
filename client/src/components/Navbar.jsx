import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX, FiHeart, FiLogOut } from 'react-icons/fi';
import { GiMuscleUp } from 'react-icons/gi';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <Link to="/" className="navbar-logo">
            <div className="logo-icon">
              <GiMuscleUp />
            </div>
            <span>FitForge</span>
          </Link>

          <div className="navbar-links">
            <Link to="/" className={isActive('/')}>Home</Link>
            <Link to="/category/Chest" className={location.pathname.startsWith('/category') ? 'active' : ''}>Workouts</Link>
            {isAuthenticated && (
              <Link to="/favorites" className={isActive('/favorites')}>
                Favorites
              </Link>
            )}
          </div>

          <div className="navbar-auth">
            {isAuthenticated ? (
              <div className="navbar-user">
                <span className="user-name">Hey, {user?.name?.split(' ')[0]}</span>
                <div className="user-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
                <button className="btn btn-ghost btn-sm" onClick={logout}>
                  <FiLogOut /> Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost btn-sm">Log In</Link>
                <Link to="/signup" className="btn btn-primary btn-sm">Sign Up</Link>
              </>
            )}
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </nav>

      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        <Link to="/" className={isActive('/')}>Home</Link>
        <Link to="/category/Chest" className={location.pathname.startsWith('/category') ? 'active' : ''}>Workouts</Link>
        {isAuthenticated && (
          <Link to="/favorites" className={isActive('/favorites')}>
            <FiHeart style={{ marginRight: 8 }} /> Favorites
          </Link>
        )}
        <div className="mobile-auth">
          {isAuthenticated ? (
            <button className="btn btn-secondary" onClick={logout} style={{ width: '100%' }}>
              <FiLogOut /> Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary" style={{ flex: 1, textAlign: 'center' }}>Log In</Link>
              <Link to="/signup" className="btn btn-primary" style={{ flex: 1, textAlign: 'center' }}>Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
