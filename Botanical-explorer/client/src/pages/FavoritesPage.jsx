import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getFavorites, removeFavorite } from '../store/favoriteSlice';
import { useNavigate } from 'react-router-dom';
import CustomPopup from '../components/customPopUp';

const FavoritesPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);
  const { favorites, loading } = useSelector((state) => state.favorite);
  const [confirming, setConfirming] = useState(null);
  const [popupMessage, setPopupMessage] = useState('');


  useEffect(() => {
    dispatch(getFavorites());
  }, [dispatch]);

    const handleRemove = (flowerId) => {
    setConfirming(flowerId); // trigger popup konfirmasi
  };

  const handleConfirmRemove = async () => {
    if (!confirming) return;

    try {
      const userId = user.id;
      await dispatch(removeFavorite({ flowerId: confirming, userId })).unwrap();
      setPopupMessage('Removed from favorites 🌸',
      dispatch(getFavorites())
      );
      
    } catch (err) {
      setPopupMessage(err || 'Failed to remove favorite');
    } finally {
      setConfirming(null); // hide confirm popup
    }
  };

  const handleCancelRemove = () => {
    setConfirming(null);
  };

  const handleViewDetails = (flowerId) => {
   navigate(`/detail/${flowerId}`);
  };


  return (
    <div className="min-h-screen bg-blush py-12">
      {confirming && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <p className="mb-4">Remove this flower from favorites?</p>
            <div className="flex justify-end gap-4">
              <button onClick={handleCancelRemove} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
              <button onClick={handleConfirmRemove} className="px-4 py-2 bg-red-500 text-white rounded">Remove</button>
            </div>
          </div>
        </div>
      )}

      {popupMessage && (
        <CustomPopup message={popupMessage} onClose={() => setPopupMessage('')} />
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-playfair text-5xl font-bold text-darkGreen mb-4">
            My Favorite Flowers 💖
          </h1>
          <p className="text-xl text-gray-700">
            Your personal collection of beautiful blooms
          </p>
        </div>

        {/* Favorites Grid */}
        {favorites.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
            <p className="text-2xl text-gray-600 mb-6">
              You haven't added any favorites yet
            </p>
            <button
              onClick={() => navigate('/explore')}
              className="bg-darkGreen text-white px-8 py-3 rounded-full font-semibold hover:bg-olive transition-colors"
            >
              Explore Flowers
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((favorite) => (
              <div
                key={favorite.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Image */}
                <div className="h-48 overflow-hidden">
                  <img
                    src={favorite.imageUrl}
                    alt={favorite.flowerName}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-playfair text-xl font-bold text-darkGreen mb-2">
                    {favorite.flowerName}
                  </h3>

                  {favorite.scientificName && (
                    <p className="text-sm text-gray-600 italic mb-2">
                      {favorite.scientificName}
                    </p>
                  )}

                  <div className="space-y-1 mb-4">
                    {favorite.family && (
                      <p className="text-sm text-gray-700">
                        <span className="font-semibold">Family:</span> {favorite.family}
                      </p>
                    )}
                    {favorite.kingdom && (
                      <p className="text-sm text-gray-700">
                        <span className="font-semibold">Kingdom:</span> {favorite.kingdom}
                      </p>
                    )}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleViewDetails(favorite.flowerId)}
                      className="flex-1 bg-olive text-white py-2 rounded-lg hover:bg-darkGreen transition-colors text-sm"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => handleRemove(favorite.flowerId)}
                      className="px-4 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;