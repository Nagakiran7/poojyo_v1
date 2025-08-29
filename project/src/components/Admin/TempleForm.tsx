import { useState, useEffect } from 'react';
import { X, MapPin, Upload } from 'lucide-react';
import { Temple } from '../../types/temple';

interface TempleFormProps {
  temple?: Temple | null;
  onClose: () => void;
  onSave: (temple: Omit<Temple, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

export default function TempleForm({ temple, onClose, onSave }: TempleFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    coordinates: {
      latitude: 0,
      longitude: 0
    },
    description: '',
    photos: [] as string[],
    isActive: true
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (temple) {
      setFormData({
        name: temple.name,
        address: temple.address,
        coordinates: temple.coordinates,
        description: temple.description,
        photos: temple.photos,
        isActive: temple.isActive
      });
    }
  }, [temple]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // If coordinates are not set, try to geocode the address
      if (formData.coordinates.latitude === 0 && formData.coordinates.longitude === 0) {
        await geocodeAddress();
      }

      onSave(formData);
    } catch (error) {
      console.error('Error saving temple:', error);
      alert('Error saving temple. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const geocodeAddress = async () => {
    try {
      // Simple geocoding using a free service (in production, use a proper geocoding service)
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(formData.address)}`
      );
      const data = await response.json();
      
      if (data && data.length > 0) {
        setFormData(prev => ({
          ...prev,
          coordinates: {
            latitude: parseFloat(data[0].lat),
            longitude: parseFloat(data[0].lon)
          }
        }));
      }
    } catch (error) {
      console.error('Geocoding error:', error);
      // Continue without coordinates if geocoding fails
    }
  };

  const handlePhotoAdd = () => {
    const photoUrl = prompt('Enter photo URL:');
    if (photoUrl) {
      setFormData(prev => ({
        ...prev,
        photos: [...prev.photos, photoUrl]
      }));
    }
  };

  const handlePhotoRemove = (index: number) => {
    setFormData(prev => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            {temple ? 'Edit Temple' : 'Add New Temple'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Temple Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Enter temple name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address *
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                rows={3}
                placeholder="Enter complete address"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Latitude
              </label>
              <input
                type="number"
                step="any"
                value={formData.coordinates.latitude}
                onChange={(e) => setFormData({
                  ...formData,
                  coordinates: {
                    ...formData.coordinates,
                    latitude: parseFloat(e.target.value) || 0
                  }
                })}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Auto-filled from address"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Longitude
              </label>
              <input
                type="number"
                step="any"
                value={formData.coordinates.longitude}
                onChange={(e) => setFormData({
                  ...formData,
                  coordinates: {
                    ...formData.coordinates,
                    longitude: parseFloat(e.target.value) || 0
                  }
                })}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Auto-filled from address"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              rows={4}
              placeholder="Describe the temple, its significance, and features"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Photos
            </label>
            <div className="space-y-3">
              {formData.photos.map((photo, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                  <img
                    src={photo}
                    alt={`Temple photo ${index + 1}`}
                    className="w-16 h-16 object-cover rounded-lg"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://cdn.pixabay.com/photo/2020/02/03/00/12/temple-4956432_1280.jpg';
                    }}
                  />
                  <div className="flex-1">
                    <input
                      type="url"
                      value={photo}
                      onChange={(e) => {
                        const newPhotos = [...formData.photos];
                        newPhotos[index] = e.target.value;
                        setFormData({ ...formData, photos: newPhotos });
                      }}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Photo URL"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handlePhotoRemove(index)}
                    className="text-red-500 hover:text-red-700 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
              
              <button
                type="button"
                onClick={handlePhotoAdd}
                className="w-full p-3 border-2 border-dashed border-gray-300 rounded-xl hover:border-orange-500 transition-colors flex items-center justify-center space-x-2 text-gray-600 hover:text-orange-600"
              >
                <Upload className="w-5 h-5" />
                <span>Add Photo URL</span>
              </button>
            </div>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="isActive"
              checked={formData.isActive}
              onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
              className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
            />
            <label htmlFor="isActive" className="ml-2 text-sm text-gray-700">
              Temple is active and visible to users
            </label>
          </div>

          <div className="flex space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 disabled:opacity-50"
            >
              {isLoading ? 'Saving...' : temple ? 'Update Temple' : 'Add Temple'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}