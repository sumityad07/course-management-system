import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        📚 LearnSmart
      </Link>
      <div className="nav-links">
        <Link to="/courses">Courses</Link>
        {user ? (
          <>
            {user.role === 'admin' ? (
              <Link to="/admin">Admin Dashboard</Link>
            ) : (
              <Link to="/dashboard">My Dashboard</Link>
            )}
            <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
              Hi, {user.name}
            </span>
            <button className="btn-nav" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn-nav">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;