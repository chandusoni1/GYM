import { Link } from 'react-router-dom';
import { GiMuscleUp } from 'react-icons/gi';
import { FiInstagram, FiTwitter, FiYoutube, FiGithub } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="navbar-logo">
            <div className="logo-icon">
              <GiMuscleUp />
            </div>
            <span>FitForge</span>
          </Link>
          <p>
            Your ultimate fitness companion. Access expert-curated exercises,
            professional video guides, and build your perfect workout routine.
          </p>
        </div>

        <div className="footer-column">
          <h4>Workouts</h4>
          <Link to="/category/Chest">Chest</Link>
          <Link to="/category/Back">Back</Link>
          <Link to="/category/Legs">Legs</Link>
          <Link to="/category/Arms">Arms</Link>
          <Link to="/category/Abs">Abs</Link>
        </div>

        <div className="footer-column">
          <h4>Account</h4>
          <Link to="/login">Log In</Link>
          <Link to="/signup">Sign Up</Link>
          <Link to="/favorites">Favorites</Link>
        </div>

        <div className="footer-column">
          <h4>Support</h4>
          <a href="#" onClick={(e) => e.preventDefault()}>Help Center</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Contact Us</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Terms of Service</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 FitForge. All rights reserved.</p>
        <div className="footer-social">
          <a href="#" onClick={(e) => e.preventDefault()} aria-label="Instagram"><FiInstagram /></a>
          <a href="#" onClick={(e) => e.preventDefault()} aria-label="Twitter"><FiTwitter /></a>
          <a href="#" onClick={(e) => e.preventDefault()} aria-label="YouTube"><FiYoutube /></a>
          <a href="#" onClick={(e) => e.preventDefault()} aria-label="GitHub"><FiGithub /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
