import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Star, Clock, Calendar } from 'lucide-react';

export default function AstrologyConsultation() {
  const [showComingSoon, setShowComingSoon] = useState(true);
  const navigate = useNavigate();

  const handleClose = () => {
    setShowComingSoon(false);
    navigate('/');
  };

  return (
    <div className="p-6">
      {/* Coming Soon Modal */}
      {showComingSoon && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Astrology Consultation</h2>
              <button
                onClick={handleClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 text-center space-y-6">
              <div className="text-6xl mb-4">🔮</div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Coming Soon!</h3>
                <p className="text-gray-600 mb-4">
                  We're working hard to bring you the best astrology consultation experience. 
                  This feature will be available soon with expert astrologers and personalized readings.
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4">
                <h4 className="font-semibold text-purple-800 mb-2">What's Coming:</h4>
                <div className="space-y-2 text-sm text-purple-700">
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4" />
                    <span>Live astrology consultations</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>Personalized horoscope readings</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>Kundli analysis and predictions</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={handleClose}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}