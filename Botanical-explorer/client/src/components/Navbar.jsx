import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl">🌸</span>
            <span className="font-playfair text-xl font-bold text-darkGreen">
              FloraScope
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-darkGreen transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/explore"
              className="text-gray-700 hover:text-darkGreen transition-colors font-medium"
            >
              Explore
            </Link>
            {isAuthenticated && (
              <>
                <Link
                  to="/favorites"
                  className="text-gray-700 hover:text-darkGreen transition-colors font-medium"
                >
                  Favorites
                </Link>
                <Link
                  to="/flower-of-the-day"
                  className="text-gray-700 hover:text-darkGreen transition-colors font-medium"
                >
                  Flower of The Day
                </Link>
              </>
            )}
            <Link
              to="/about"
              className="text-gray-700 hover:text-darkGreen transition-colors font-medium"
            >
              About
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <span className="text-gray-700 font-medium">
                  Hi, {user?.username}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-darkGreen text-white px-4 py-2 rounded-lg hover:bg-olive transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-darkGreen transition-colors font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-darkGreen text-white px-4 py-2 rounded-lg hover:bg-olive transition-colors"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;