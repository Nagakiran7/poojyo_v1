import { useState, useEffect } from 'react';
import { Search, MapPin, Clock, Star, Filter, Navigation } from 'lucide-react';
import { Temple, SearchFilters } from '../types/temple';
import { templeStore } from '../lib/temple-store';
import TempleCard from '../components/TempleCard';
import TempleDetails from '../components/TempleDetails';

export default function TempleBooking() {
  const [temples, setTemples] = useState<Temple[]>([]);
  const [selectedTemple, setSelectedTemple] = useState<Temple | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<{latitude: number, longitude: number} | null>(null);
  const [radiusFilter, setRadiusFilter] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalTemples, setTotalTemples] = useState(0);
  const itemsPerPage = 6;

  useEffect(() => {
    loadTemples();
  }, [searchQuery, currentLocation, radiusFilter, currentPage]);

  useEffect(() => {
    const unsubscribe = templeStore.subscribe(() => {
      loadTemples();
    });
    return unsubscribe;
  }, []);

  const loadTemples = () => {
    setIsLoading(true);
    
    const filters: SearchFilters = {
      query: searchQuery,
      page: currentPage,
      limit: itemsPerPage
    };

    if (currentLocation) {
      filters.location = {
        latitude: currentLocation.latitude,
        longitude: currentLocation.longitude,
        radius: radiusFilter
      };
    }

    const result = templeStore.getTemples(filters);
    setTemples(result.temples);
    setTotalTemples(result.total);
    setIsLoading(false);
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('Unable to get your location. Please enable location services.');
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  const totalPages = Math.ceil(totalTemples / itemsPerPage);

  if (selectedTemple) {
    return (
      <TempleDetails 
        temple={selectedTemple} 
        onBack={() => setSelectedTemple(null)} 
      />
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Temple Pooja Booking</h1>
        <p className="text-gray-600">Find temples near you and book pooja services</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search temples by name or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <button
              onClick={getCurrentLocation}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-colors"
            >
              <Navigation className="w-4 h-4" />
              <span className="text-sm">Use My Location</span>
            </button>
            
            {currentLocation && (
              <span className="text-sm text-green-600">📍 Location enabled</span>
            )}
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-xl hover:bg-orange-200 transition-colors"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>

        {showFilters && (
          <div className="border-t pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search Radius (km)
                </label>
                <select
                  value={radiusFilter}
                  onChange={(e) => setRadiusFilter(Number(e.target.value))}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  disabled={!currentLocation}
                >
                  <option value={5}>5 km</option>
                  <option value={10}>10 km</option>
                  <option value={25}>25 km</option>
                  <option value={50}>50 km</option>
                </select>
              </div>
            </div>
          </div>
        )}

        <div className="text-sm text-gray-600">
          {isLoading ? 'Searching...' : `Found ${totalTemples} temples`}
        </div>
      </div>

      {/* Temples Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm animate-pulse">
              <div className="h-48 bg-gray-200 rounded-xl mb-4"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-3 bg-gray-200 rounded mb-4"></div>
              <div className="h-8 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      ) : temples.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {temples.map((temple) => (
              <TempleCard
                key={temple.id}
                temple={temple}
                onClick={() => setSelectedTemple(temple)}
                currentLocation={currentLocation}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Previous
              </button>
              
              <div className="flex space-x-1">
                {[...Array(totalPages)].map((_, index) => {
                  const page = index + 1;
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-2 rounded-lg ${
                        currentPage === page
                          ? 'bg-orange-500 text-white'
                          : 'border border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🏛️</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No temples found</h3>
          <p className="text-gray-600 mb-4">Try adjusting your search criteria or location</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setCurrentLocation(null);
              setCurrentPage(1);
            }}
            className="bg-orange-500 text-white px-6 py-2 rounded-xl font-medium hover:bg-orange-600 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Features */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Why Book Through Poojyo?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🏛️</span>
            <div>
              <h3 className="font-medium text-gray-900">Verified Temples</h3>
              <p className="text-sm text-gray-600">All temples are verified and authentic</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">📱</span>
            <div>
              <h3 className="font-medium text-gray-900">Easy Booking</h3>
              <p className="text-sm text-gray-600">Book pooja services with just a few taps</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">📍</span>
            <div>
              <h3 className="font-medium text-gray-900">Location-Based Search</h3>
              <p className="text-sm text-gray-600">Find temples near your location</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">💳</span>
            <div>
              <h3 className="font-medium text-gray-900">Secure Payments</h3>
              <p className="text-sm text-gray-600">Safe and secure payment processing</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}