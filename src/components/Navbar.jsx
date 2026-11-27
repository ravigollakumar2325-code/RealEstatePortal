import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { FaSun, FaMoon, FaExchangeAlt, FaUserCircle, FaBuilding, FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
  const { theme, setTheme, isRTL, setIsRTL, user, isLoggedIn, logout } = useContext(AppContext);
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    navigate('/login', { state: { defaultRole: role } });
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body border-bottom py-3 sticky-top">
      <div className="container-fluid px-4">
        <Link className="navbar-brand fw-bold fs-4 d-flex align-items-center gap-2" to="/">
          <div className="bg-dark text-white p-2 rounded-3"><FaBuilding size={20} /></div>
          PrimeEstates
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-medium">
            <li className="nav-item"><a className="nav-link px-3" href="#home">Home</a></li>
            <li className="nav-item"><a className="nav-link px-3" href="#services">Services</a></li>
            <li className="nav-item"><a className="nav-link px-3" href="#gallery">Gallery</a></li>
            <li className="nav-item"><a className="nav-link px-3" href="#about">About</a></li>

            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle px-3" href="#" role="button" data-bs-toggle="dropdown">
                Dashboards
              </a>
              <ul className="dropdown-menu shadow border-0 rounded-3">
                <li><button className="dropdown-item py-2" onClick={() => handleRoleSelect('admin')}>Admin Login</button></li>
                <li><button className="dropdown-item py-2" onClick={() => handleRoleSelect('agent')}>Agent Login</button></li>
              </ul>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-outline-secondary rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }} onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
              {theme === 'light' ? <FaMoon /> : <FaSun />}
            </button>
            <button className="btn btn-outline-secondary rounded-pill px-3 py-2 d-flex align-items-center gap-2" onClick={() => setIsRTL(!isRTL)}>
              <FaExchangeAlt /> {isRTL ? 'RTL' : 'LTR'}
            </button>

            {isLoggedIn ? (
              <div className="dropdown">
                <button className="btn btn-warning fw-bold rounded-pill px-3 py-2 dropdown-toggle text-dark d-flex align-items-center gap-2" data-bs-toggle="dropdown">
                  <FaUserCircle /> {user?.name.split(' ')[0]}
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow border-0">
                  <li><Link className="dropdown-item" to="/dashboard">My Dashboard</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><button className="dropdown-item text-danger fw-bold" onClick={logout}><FaSignOutAlt className="me-1" /> Sign Out</button></li>
                </ul>
              </div>
            ) : (
              <Link to="/login" className="btn btn-warning fw-bold rounded-pill px-4 py-2 text-dark">Login</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
