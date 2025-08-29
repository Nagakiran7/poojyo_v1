import { MapPin, Clock, Star } from 'lucide-react';
import { Temple } from '../types/temple';
import { templeStore } from '../lib/temple-store';

interface TempleCardProps {
  temple: Temple;
  onClick: () => void;
  currentLocation?: { latitude: number; longitude: number } | null;
}

export default function TempleCard({ temple, onClick, currentLocation }: TempleCardProps) {
  const services = templeStore.getServicesByTempleId(temple.id);
  const minPrice = services.length > 0 ? Math.min(...services.map(s => s.price)) : 0;

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const distance = currentLocation 
    ? calculateDistance(
        currentLocation.latitude,
        currentLocation.longitude,
        temple.coordinates.latitude,
        temple.coordinates.longitude
      )
    : null;

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="relative h-48">
        <img
          src={temple.photos[0] || 'https://images.pexels.com/photos/2007401/pexels-photo-2007401.jpeg?auto=compress&cs=tinysrgb&w=800'}
          alt={temple.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/2007401/pexels-photo-2007401.jpeg?auto=compress&cs=tinysrgb&w=800';
          }}
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 text-yellow-500 fill-current" />
            <span className="text-xs font-medium">4.8</span>
          </div>
        </div>
        {distance && (
          <div className="absolute top-4 left-4 bg-blue-500 text-white px-2 py-1 rounded-full">
            <span className="text-xs font-medium">{distance.toFixed(1)} km</span>
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{temple.name}</h3>
        
        <div className="flex items-start space-x-2 mb-3">
          <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-gray-600 line-clamp-2">{temple.address}</p>
        </div>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{temple.description}</p>

        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{services.length} services</span>
            </div>
            {minPrice > 0 && (
              <span className="font-medium text-orange-600">From ₹{minPrice}</span>
            )}
          </div>
          
          <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-xl text-sm font-medium hover:shadow-lg transition-all duration-200 active:scale-95">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}