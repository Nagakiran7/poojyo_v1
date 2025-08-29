import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Search, Bot, Globe, Zap } from 'lucide-react';
import { AIService } from '../../types/ai-service';
import { aiServiceManager } from '../../lib/ai-service-manager';
import AIServiceForm from '../../components/Admin/AIServiceForm';

export default function AIConfiguration() {
  const [services, setServices] = useState<AIService[]>([]);
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [editingService, setEditingService] = useState<AIService | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = () => {
    setServices(aiServiceManager.getServices());
  };

  const handleEditService = (service: AIService) => {
    setEditingService(service);
    setShowServiceForm(true);
  };

  const handleDeleteService = (service: AIService) => {
    if (confirm(`Are you sure you want to delete ${service.name}?`)) {
      aiServiceManager.deleteService(service.id);
      loadServices();
    }
  };

  const handleToggleStatus = (service: AIService) => {
    aiServiceManager.updateService(service.id, { isActive: !service.isActive });
    loadServices();
  };

  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    totalServices: services.length,
    activeServices: services.filter(s => s.isActive).length,
    categories: [...new Set(services.map(s => s.category))].length
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Services Configuration</h1>
          <p className="text-gray-600">Manage AI services and their configurations</p>
        </div>
        <button
          onClick={() => {
            setEditingService(null);
            setShowServiceForm(true);
          }}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 active:scale-95 flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add AI Service</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-purple-600">{stats.totalServices}</div>
          <div className="text-sm text-gray-600">Total Services</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-green-600">{stats.activeServices}</div>
          <div className="text-sm text-gray-600">Active Services</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-blue-600">{stats.categories}</div>
          <div className="text-sm text-gray-600">Categories</div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search AI services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div className="mt-2 text-sm text-gray-600">
          Showing {filteredServices.length} of {services.length} services
        </div>
      </div>

      {/* Services Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Service
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Endpoint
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
              {filteredServices.map((service) => (
                <tr key={service.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                        <span className="text-lg">{service.icon}</span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{service.name}</div>
                        <div className="text-sm text-gray-500">{service.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                      {service.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 font-mono bg-gray-50 p-2 rounded max-w-xs truncate">
                      {service.endpoint}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleToggleStatus(service)}
                      className={`px-3 py-1 text-xs rounded-full font-medium ${
                        service.isActive 
                          ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                          : 'bg-red-100 text-red-800 hover:bg-red-200'
                      } transition-colors`}
                    >
                      {service.isActive ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleEditService(service)}
                      className="text-blue-600 hover:text-blue-900 mr-3"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteService(service)}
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
        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🤖</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No AI services found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search criteria</p>
            <button
              onClick={() => setSearchQuery('')}
              className="bg-purple-500 text-white px-6 py-2 rounded-xl font-medium hover:bg-purple-600 transition-colors"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>

      {/* AI Service Form Modal */}
      {showServiceForm && (
        <AIServiceForm
          service={editingService}
          onClose={() => {
            setShowServiceForm(false);
            setEditingService(null);
          }}
          onSave={(service) => {
            if (editingService) {
              aiServiceManager.updateService(editingService.id, service);
            } else {
              aiServiceManager.addService(service);
            }
            loadServices();
            setShowServiceForm(false);
            setEditingService(null);
          }}
        />
      )}
    </div>
  );
}