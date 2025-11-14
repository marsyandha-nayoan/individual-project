import { useEffect } from 'react';

const CustomPopup = ({ message, duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => onClose?.(), duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className="fixed top-4 right-4 bg-warmAccent text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fadeIn">
      {message}
    </div>
  );
};

export default CustomPopup;
