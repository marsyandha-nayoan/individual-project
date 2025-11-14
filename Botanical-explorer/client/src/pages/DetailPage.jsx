import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getFlowerDetail } from '../store/flowerSlice';
import { addFavorite, checkFavorite } from '../store/favoriteSlice';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import CustomPopup from '../components/customPopUp';

// Fix Leaflet default icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { currentFlower, loading } = useSelector((state) => state.flower);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { isFavorited } = useSelector((state) => state.favorite);
  const [popupMessage, setPopupMessage] = useState('');
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  useEffect(() => {
    dispatch(getFlowerDetail(id));
    if (isAuthenticated) {
      dispatch(checkFavorite(id));
    }
  }, [dispatch, id, isAuthenticated]);

  const handleAddToFavorites = async () => {
    if (!isAuthenticated) {
      setShowLoginPrompt(true);
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      return;
    }

    if (!isFavorited && currentFlower) {
      try {
        await dispatch(addFavorite({
          flowerId: currentFlower.id.toString(),
          flowerName: currentFlower.commonName || currentFlower.scientificName,
          scientificName: currentFlower.scientificName,
          family: currentFlower.family,
          kingdom: currentFlower.kingdom,
          imageUrl: currentFlower.imageUrl
        })).unwrap();
        setPopupMessage('Added to favorites! 💖');
      } catch (error) {
        setPopupMessage(error || 'Failed to add to favorites');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-blush flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-darkGreen"></div>
      </div>
    );
  }

  if (!currentFlower) {
    return (
      <div className="min-h-screen bg-blush flex items-center justify-center">
        <p className="text-2xl text-gray-600">Flower not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blush py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         {popupMessage && (
          <CustomPopup message={popupMessage} onClose={() => setPopupMessage('')} />
        )}
        {/* Login Prompt */}
        {showLoginPrompt && (
          <div className="fixed top-20 right-4 bg-warmAccent text-white px-6 py-4 rounded-lg shadow-lg z-50 animate-fadeIn">
            Please login to add favorites. Redirecting...
          </div>
        )}

        {/* Back Button */}
        <button
          onClick={() => navigate('/explore')}
          className="mb-8 flex items-center text-darkGreen hover:text-olive transition-colors font-semibold"
        >
          ← Back to Explore
        </button>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image */}
            <div className="h-96 lg:h-auto">
              <img
                src={currentFlower.imageUrl}
                alt={currentFlower.commonName || currentFlower.scientificName}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Info */}
            <div className="p-8">
              <h1 className="font-playfair text-4xl font-bold text-darkGreen mb-4">
                {currentFlower.commonName || currentFlower.scientificName}
              </h1>

              {currentFlower.scientificName && currentFlower.commonName && (
                <p className="text-xl text-gray-600 italic mb-6">
                  {currentFlower.scientificName}
                </p>
              )}

              <div className="space-y-4 mb-8">
                <div>
                  <span className="font-semibold text-gray-700">Kingdom:</span>
                  <span className="ml-2 text-gray-600">{currentFlower.kingdom}</span>
                </div>
                {currentFlower.phylum && (
                  <div>
                    <span className="font-semibold text-gray-700">Phylum:</span>
                    <span className="ml-2 text-gray-600">{currentFlower.phylum}</span>
                  </div>
                )}
                {currentFlower.class && (
                  <div>
                    <span className="font-semibold text-gray-700">Class:</span>
                    <span className="ml-2 text-gray-600">{currentFlower.class}</span>
                  </div>
                )}
                {currentFlower.order && (
                  <div>
                    <span className="font-semibold text-gray-700">Order:</span>
                    <span className="ml-2 text-gray-600">{currentFlower.order}</span>
                  </div>
                )}
                {currentFlower.family && (
                  <div>
                    <span className="font-semibold text-gray-700">Family:</span>
                    <span className="ml-2 text-gray-600">{currentFlower.family}</span>
                  </div>
                )}
                {currentFlower.genus && (
                  <div>
                    <span className="font-semibold text-gray-700">Genus: </span>
                    <span className="ml-2 text-gray-600">{currentFlower.genus}</span>
                  </div>
                )}
              </div>

              {/* Vernacular Names */}
              {currentFlower.vernacularNames && currentFlower.vernacularNames.length > 0 && (
                <div className="mb-8">
                  <h3 className="font-semibold text-gray-700 mb-2">Common Names:</h3>
                  <div className="flex flex-wrap gap-2">
                    {currentFlower.vernacularNames.slice(0, 5).map((name, index) => (
                      <span
                        key={index}
                        className="bg-softGreen px-3 py-1 rounded-full text-sm text-gray-700"
                      >
                        {name.vernacularName} ({name.language})
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={handleAddToFavorites}
                  disabled={isFavorited}
                  className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                    isFavorited
                      ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                      : 'bg-warmAccent text-white hover:bg-orange-500'
                  }`}
                >
                  {isFavorited ? '💖 Already in Favorites' : '💖 Add to Favorites'}
                </button>
              </div>
            </div>
          </div>

          {/* Distribution Map */}
          {currentFlower.occurrences && currentFlower.occurrences.length > 0 && (
            <div className="p-8 border-t">
              <h2 className="font-playfair text-3xl font-bold text-darkGreen mb-6">
                Global Distribution Map
              </h2>
              <p className="text-gray-600 mb-4">
                Showing {currentFlower.occurrences.length} recorded locations
              </p>
              <MapContainer
                center={[20, 0]}
                zoom={2}
                scrollWheelZoom={true}
                className="h-96 rounded-lg"
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {currentFlower.occurrences.map((occurrence, index) => (
                  <Marker key={index} position={[occurrence.lat, occurrence.lng]}>
                    <Popup>
                      <div>
                        <p className="font-semibold">{currentFlower.commonName}</p>
                        {occurrence.country && <p>Country: {occurrence.country}</p>}
                        {occurrence.locality && <p>Locality: {occurrence.locality}</p>}
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          )}

          {/* Description */}
          {currentFlower.description && (
            <div className="p-8 border-t bg-blush">
              <h2 className="font-playfair text-3xl font-bold text-darkGreen mb-4">
                Description
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {currentFlower.description}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailPage;