import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { setAuthFromStorage } from './store/authSlice';
import { getToken, getUser } from './utils/localStorage';

// Components
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ExplorePage from './pages/ExplorePage';
import DetailPage from './pages/DetailPage';
import FavoritesPage from './pages/FavoritesPage';
import FlowerOfTheDayPage from './pages/FlowerOfTheDayPage';
import AboutPage from './pages/AboutPage';

function App() {
  const dispatch = useDispatch();
  const GOOGLE_CLIENT_ID ="653044047014-g04t7krkvkeejrmhe6562brkm1lq0s1p.apps.googleusercontent.com";

  // Check localStorage untuk auth saat app load
  useEffect(() => {
    const token = getToken();
    const user = getUser();

    if (token && user) {
      dispatch(setAuthFromStorage({ token, user }));
    }
  }, [dispatch]);

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/detail/:id" element={<DetailPage />} />
            <Route path="/about" element={<AboutPage />} />

            {/* Protected Routes */}
            <Route
              path="/favorites"
              element={
                <ProtectedRoute>
                  <FavoritesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/flower-of-the-day"
              element={
                <ProtectedRoute>
                  <FlowerOfTheDayPage />
                </ProtectedRoute>
              }
            />

            {/* 404 Page */}
            <Route
              path="*"
              element={
                <div className="min-h-screen bg-blush flex items-center justify-center">
                  <div className="text-center">
                    <h1 className="font-playfair text-6xl font-bold text-darkGreen mb-4">
                      404
                    </h1>
                    <p className="text-2xl text-gray-700 mb-8">Page not found 🌸</p>
                    <Link
                      to="/"
                      className="bg-darkGreen text-white px-8 py-3 rounded-full font-semibold hover:bg-olive transition-colors inline-block"
                    >
                      Go Home
                    </Link>
                  </div>
                </div>
              }
            />

          </Routes>
        </div>
      </Router>
    </GoogleOAuthProvider>
  );
}

export default App;