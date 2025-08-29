import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Search, Star, MapPin, Phone, Mail } from 'lucide-react';
import { Priest } from '../../lib/priest-store';
import { priestStore } from '../../lib/priest-store';
import PriestForm from '../../components/Admin/PriestForm';

export default function PriestManagement() {
  const [priests, setPriests] = useState<Priest[]>([]);
  const [showPriestForm, setShowPriestForm] = useState(false);
  const [editingPriest, setEditingPriest] = useState<Priest | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadPriests();
    const unsubscribe = priestStore.subscribe(() => {
      loadPriests();
    });
    return unsubscribe;
  }, []);

  const loadPriests = () => {
    setPriests(priestStore.getPriests());
  };

  const handleEditPriest = (priest: Priest) => {
    setEditingPriest(priest);
    setShowPriestForm(true);
  };

  const handleDeletePriest = (priest: Priest) => {
    if (confirm(`Are you sure you want to delete ${priest.name}?`)) {
      priestStore.deletePriest(priest.id);
    }
  };

  const filteredPriests = priests.filter(priest =>
    priest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    priest.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    priest.phone.includes(searchQuery) ||
    priest.specializations.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const stats = priestStore.getStats();

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Priest Management</h1>
          <p className="text-gray-600">Manage priests and their services</p>
        </div>
        <button
          onClick={() => {
            setEditingPriest(null);
            setShowPriestForm(true);
          }}
          className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 active:scale-95 flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Priest</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
          <div className="text-sm text-gray-600">Total Priests</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-green-600">{stats.active}</div>
          <div className="text-sm text-gray-600">Active Priests</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-yellow-600">{stats.avgRating.toFixed(1)}</div>
          <div className="text-sm text-gray-600">Average Rating</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-purple-600">{stats.totalBookings}</div>
          <div className="text-sm text-gray-600">Total Bookings</div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search priests by name, email, phone, or specialization..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
        <div className="mt-2 text-sm text-gray-600">
          Showing {filteredPriests.length} of {priests.length} priests
        </div>
      </div>

      {/* Priests Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Experience
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Specializations
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rating
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPriests.map((priest) => (
                <tr key={priest.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold">
                          {priest.name.charAt(0)}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{priest.name}</div>
                        <div className="text-sm text-gray-500 flex items-center space-x-1">
                          <Mail className="w-3 h-3" />
                          <span>{priest.email}</span>
                        </div>
                        <div className="text-sm text-gray-500 flex items-center space-x-1">
                          <Phone className="w-3 h-3" />
                          <span>{priest.phone}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {priest.experience} years
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {priest.specializations.slice(0, 2).map((spec, index) => (
                        <span key={index} className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full">
                          {spec}
                        </span>
                      ))}
                      {priest.specializations.length > 2 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                          +{priest.specializations.length - 2} more
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{priest.rating}</span>
                      <span className="text-xs text-gray-500">({priest.totalBookings})</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      priest.isActive 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {priest.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleEditPriest(priest)}
                      className="text-blue-600 hover:text-blue-900 mr-3"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeletePriest(priest)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* No Results */}
        {filteredPriests.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">👨‍🦳</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No priests found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search criteria</p>
            <button
              onClick={() => setSearchQuery('')}
              className="bg-orange-500 text-white px-6 py-2 rounded-xl font-medium hover:bg-orange-600 transition-colors"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>

      {/* Priest Form Modal */}
      {showPriestForm && (
        <PriestForm
          priest={editingPriest}
          onClose={() => {
            setShowPriestForm(false);
            setEditingPriest(null);
          }}
          onSave={(priest) => {
            if (editingPriest) {
              priestStore.updatePriest(editingPriest.id, priest);
            } else {
              priestStore.addPriest(priest);
            }
            setShowPriestForm(false);
            setEditingPriest(null);
          }}
        />
      )}
    </div>
  );
}