import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { searchFlowers, setSearchQuery } from '../store/flowerSlice';
import FlowerCard from '../components/FLowerCard';

const ExplorePage = () => {
  const dispatch = useDispatch();
  const { flowers, loading, searchQuery, count } = useSelector((state) => state.flower);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    // Initial search dengan query kosong (akan tampil bunga random)
    dispatch(searchFlowers({ query: '', limit: 20, offset: 0 }));
  }, [dispatch]);

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setSearchQuery(inputValue));
    dispatch(searchFlowers({ query: inputValue, limit: 20, offset: 0 }));
  };

  const handleLoadMore = () => {
    dispatch(searchFlowers({ 
      query: searchQuery, 
      limit: 20, 
      offset: flowers.length 
    }));
  };

  return (
    <div className="min-h-screen bg-blush py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-playfair text-5xl font-bold text-darkGreen mb-4">
            Explore Flowers 🌸
          </h1>
          <p className="text-xl text-gray-700">
            Discover thousands of botanical species from around the world
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12">
          <div className="flex gap-4">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Search for flowers... (e.g., Rose, Tulip, Orchid)"
              className="flex-1 px-6 py-4 border-2 border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-olive text-lg"
            />
            <button
              type="submit"
              className="bg-darkGreen text-white px-8 py-4 rounded-full font-semibold hover:bg-olive transition-colors"
            >
              Search
            </button>
          </div>
        </form>

        {/* Results Count */}
        {!loading && flowers.length > 0 && (
          <p className="text-center text-gray-600 mb-8">
            Found {count} results {searchQuery && `for "${searchQuery}"`}
          </p>
        )}

        {/* Loading */}
        {loading && flowers.length === 0 ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-darkGreen"></div>
          </div>
        ) : (
          <>
            {/* Flowers Grid */}
            {flowers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {flowers.map((flower) => (
                  <FlowerCard key={flower.id} flower={flower} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-2xl text-gray-600">No flowers found. Try a different search term.</p>
              </div>
            )}

            {/* Load More Button */}
            {flowers.length > 0 && flowers.length < count && (
              <div className="text-center mt-12">
                <button
                  onClick={handleLoadMore}
                  disabled={loading}
                  className="bg-olive text-white px-8 py-3 rounded-full font-semibold hover:bg-darkGreen transition-colors disabled:opacity-50"
                >
                  {loading ? 'Loading...' : 'Load More'}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ExplorePage;