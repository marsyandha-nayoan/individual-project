import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getPopularFlowers } from '../store/flowerSlice';
import FlowerCard from '../components/FLowerCard';

const HomePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { popularFlowers, loading } = useSelector((state) => state.flower);

  useEffect(() => {
    dispatch(getPopularFlowers());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-blush">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center bg-gradient-to-br from-softGreen to-olive overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl">🌺</div>
          <div className="absolute bottom-20 right-20 text-9xl">🌸</div>
          <div className="absolute top-40 right-40 text-7xl">🌷</div>
          <div className="absolute bottom-40 left-40 text-7xl">🌻</div>
        </div>
        
        <div className="relative z-10 text-center px-4">
          <h1 className="font-playfair text-6xl md:text-7xl font-bold text-white mb-6 animate-fadeIn">
            Discover the Language of Flowers 🌺
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 max-w-2xl mx-auto">
            Explore the botanical world, learn about diverse species, and connect with nature's most beautiful creations
          </p>
          <button
            onClick={() => navigate('/explore')}
            className="bg-white text-darkGreen px-8 py-4 rounded-full text-lg font-semibold hover:bg-blush transition-all transform hover:scale-105 shadow-lg"
          >
            Explore Flowers →
          </button>
        </div>
      </section>

      {/* Popular Flowers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-playfair text-4xl font-bold text-center text-darkGreen mb-12">
          Popular Flowers
        </h2>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-darkGreen"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularFlowers.map((flower) => (
              <FlowerCard key={flower.id} flower={flower} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-gradient-to-r from-olive to-darkGreen py-16 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="font-playfair text-4xl font-bold mb-6">
            Join Our FloraScope Community
          </h2>
          <p className="text-xl mb-8">
            Create an account to save your favorite flowers and get personalized recommendations
          </p>
          <button
            onClick={() => navigate('/register')}
            className="bg-white text-darkGreen px-8 py-4 rounded-full text-lg font-semibold hover:bg-blush transition-all transform hover:scale-105 shadow-lg"
          >
            Get Started
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;