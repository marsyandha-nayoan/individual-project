import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { checkTodayRequest, getFlowerRecommendation, clearError } from '../store/aiSlice';
import CustomPopup from '../components/customPopUp';

const FlowerOfTheDayPage = () => {
  const dispatch = useDispatch();
  const { canRequest, lastRequest, currentRecommendation, loading, error } = useSelector(
    (state) => state.ai
  );
  const [popupMessage, setPopupMessage] = useState('');
  const [mood, setMood] = useState('');
  const [showResult, setShowResult] = useState(false);

  const moods = [
    { value: 'happy', label: '😊 Happy', color: 'bg-yellow-400' },
    { value: 'sad', label: '😢 Sad', color: 'bg-blue-400' },
    { value: 'romantic', label: '💕 Romantic', color: 'bg-pink-400' },
    { value: 'peaceful', label: '🕊️ Peaceful', color: 'bg-green-400' },
    { value: 'energetic', label: '⚡ Energetic', color: 'bg-orange-400' },
    { value: 'grateful', label: '🙏 Grateful', color: 'bg-purple-400' },
    { value: 'hopeful', label: '🌟 Hopeful', color: 'bg-teal-400' },
    { value: 'melancholic', label: '🌙 Melancholic', color: 'bg-indigo-400' }
  ];

  useEffect(() => {
    dispatch(checkTodayRequest());
    
    // Check localStorage untuk tampilkan hasil hari ini
    const today = new Date().toISOString().split('T')[0];
    const lastDate = localStorage.getItem('lastAIRequestDate');
    
    if (lastDate === today && lastRequest) {
      setShowResult(true);
    }
  }, [dispatch, lastRequest]);

  const handleAskAI = async () => {
    if (!mood) {
      setPopupMessage('Please select a mood first');
      return;
    }

    if (!canRequest) {
      setPopupMessage('You have already requested a flower today. Please try again tomorrow! 🌷');
      return;
    }

    try {
      await dispatch(getFlowerRecommendation(mood)).unwrap();
      setShowResult(true);
      
      // Save to localStorage
      const today = new Date().toISOString().split('T')[0];
      localStorage.setItem('lastAIRequestDate', today);
    } catch (err) {
      console.error('AI request failed:', err);
    }
  };

  useEffect(() => {
    if (error) {
      alert(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blush via-softGreen to-olive py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {popupMessage && (
          <CustomPopup message={popupMessage} onClose={() => setPopupMessage('')} />
        )}

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-playfair text-5xl font-bold text-white mb-4">
            Flower of The Day 🌸
          </h1>
          <p className="text-xl text-white">
            Let AI recommend a flower based on your mood
          </p>
        </div>

        {!showResult ? (
          /* Mood Selection */
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <h2 className="font-playfair text-3xl font-bold text-darkGreen mb-6 text-center">
              How are you feeling today?
            </h2>

            {/* Mood Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {moods.map((m) => (
                <button
                  key={m.value}
                  onClick={() => setMood(m.value)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    mood === m.value
                      ? 'border-darkGreen bg-softGreen scale-105'
                      : 'border-gray-300 hover:border-olive'
                  }`}
                >
                  <div className="text-3xl mb-2">{m.label.split(' ')[0]}</div>
                  <div className="font-semibold text-gray-700">
                    {m.label.split(' ').slice(1).join(' ')}
                  </div>
                </button>
              ))}
            </div>

            {/* Ask AI Button */}
            <div className="text-center">
              <button
                onClick={handleAskAI}
                disabled={loading || !canRequest}
                className="bg-darkGreen text-white px-12 py-4 rounded-full text-xl font-semibold hover:bg-olive transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {loading ? 'Asking AI... 🌸' : 'Ask AI 🌸'}
              </button>
              
              {!canRequest && (
                <p className="mt-4 text-warmAccent font-semibold">
                  You can try again tomorrow 🌷
                </p>
              )}
            </div>
          </div>
        ) : (
          /* AI Result */
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden animate-fadeIn">
            {/* Image */}
            <div className="h-96 overflow-hidden">
              <img
                src={
                  currentRecommendation?.imageUrl ||
                  lastRequest?.imageUrl ||
                  'https://source.unsplash.com/800x600/?flower'
                }
                alt="Flower of the day"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="mb-6">
                <span className="bg-softGreen px-4 py-2 rounded-full text-sm font-semibold text-darkGreen">
                  Your Mood: {currentRecommendation?.mood || lastRequest?.mood}
                </span>
              </div>

              <h2 className="font-playfair text-4xl font-bold text-darkGreen mb-4">
                {currentRecommendation?.flowerName || lastRequest?.flowerName}
              </h2>

              {(currentRecommendation?.scientificName || lastRequest?.scientificName) && (
                <p className="text-xl text-gray-600 italic mb-6">
                  {currentRecommendation?.scientificName || lastRequest?.scientificName}
                </p>
              )}

              {/* Meaning */}
              <div className="mb-6">
                <h3 className="font-semibold text-lg text-gray-700 mb-2">
                  Symbolic Meaning:
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {currentRecommendation?.meaning || lastRequest?.flowerMeaning}
                </p>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="font-semibold text-lg text-gray-700 mb-2">
                  For You Today:
                </h3>
                <p className="text-gray-600 leading-relaxed italic">
                  {currentRecommendation?.description || lastRequest?.description}
                </p>
              </div>

              {/* Notice */}
              <div className="bg-blush p-6 rounded-lg text-center">
                <p className="text-warmAccent font-semibold text-lg">
                  You can try again tomorrow 🌷
                </p>
                <p className="text-gray-600 mt-2">
                  Come back tomorrow for a new flower recommendation!
                </p>
              </div>

              {/* Reset Button (for testing) */}
              <div className="mt-6 text-center">
                <button
                  onClick={() => {
                    setShowResult(false);
                    setMood('');
                  }}
                  className="text-gray-600 hover:text-darkGreen transition-colors"
                >
                  ← Back to mood selection
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FlowerOfTheDayPage;