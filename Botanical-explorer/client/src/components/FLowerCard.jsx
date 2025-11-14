import { useNavigate } from 'react-router-dom';

const FlowerCard = ({ flower }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/detail/${flower.id}`);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 animate-fadeIn">
      {/* Image */}
      <div className="h-48 overflow-hidden">
        <img
          src={flower.imageUrl}
          alt={flower.commonName || flower.scientificName}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-playfair text-xl font-bold text-darkGreen mb-2">
          {flower.commonName || flower.scientificName}
        </h3>
        
        {flower.scientificName && flower.commonName && (
          <p className="text-sm text-gray-600 italic mb-2">
            {flower.scientificName}
          </p>
        )}

        <div className="space-y-1 mb-4">
          {flower.family && (
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Family:</span> {flower.family}
            </p>
          )}
          {flower.kingdom && (
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Kingdom:</span> {flower.kingdom}
            </p>
          )}
        </div>

        <button
          onClick={handleViewDetails}
          className="w-full bg-olive text-white py-2 rounded-lg hover:bg-darkGreen transition-colors"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default FlowerCard;