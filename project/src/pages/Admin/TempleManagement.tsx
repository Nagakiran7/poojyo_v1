import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, MapPin, Clock, Eye, Search, Users, UserPlus, Shield } from 'lucide-react';
import { Temple, PoojaService } from '../../types/temple';
import { templeStore } from '../../lib/temple-store';
import { templeAdminStore } from '../../lib/temple-admin-store';
import { TempleAdmin } from '../../types/admin';
import TempleForm from '../../components/Admin/TempleForm';
import ServiceForm from '../../components/Admin/ServiceForm';
import TempleAdminForm from '../../components/Admin/TempleAdminForm';

export default function TempleManagement() {
  const [temples, setTemples] = useState<Temple[]>([]);
  const [selectedTemple, setSelectedTemple] = useState<Temple | null>(null);
  const [services, setServices] = useState<PoojaService[]>([]);
  const [templeAdmins, setTempleAdmins] = useState<TempleAdmin[]>([]);
  const [showTempleForm, setShowTempleForm] = useState(false);
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [showAdminForm, setShowAdminForm] = useState(false);
  const [editingTemple, setEditingTemple] = useState<Temple | null>(null);
  const [editingService, setEditingService] = useState<PoojaService | null>(null);
  const [editingAdmin, setEditingAdmin] = useState<TempleAdmin | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'services' | 'admins'>('services');

  useEffect(() => {
    loadTemples();
    const unsubscribe = templeStore.subscribe(() => {
      loadTemples();
      if (selectedTemple) {
        loadServices(selectedTemple.id);
        loadTempleAdmins(selectedTemple.id);
      }
    });
    const unsubscribeAdmins = templeAdminStore.subscribe(() => {
      if (selectedTemple) {
        loadTempleAdmins(selectedTemple.id);
      }
    });
    return () => {
      unsubscribe();
      unsubscribeAdmins();
    };
  }, [selectedTemple]);

  const loadTemples = () => {
    const result = templeStore.getTemples();
    setTemples(result.temples);
  };

  const loadServices = (templeId: string) => {
    const templeServices = templeStore.getServicesByTempleId(templeId);
    setServices(templeServices);
  };

  const loadTempleAdmins = (templeId: string) => {
    const admins = templeAdminStore.getAdminsByTempleId(templeId);
    setTempleAdmins(admins);
  };

  const handleTempleSelect = (temple: Temple) => {
    setSelectedTemple(temple);
    setActiveTab('services');
    loadServices(temple.id);
    loadTempleAdmins(temple.id);
  };

  const handleEditTemple = (temple: Temple) => {
    setEditingTemple(temple);
    setShowTempleForm(true);
  };

  const handleDeleteTemple = (temple: Temple) => {
    if (confirm(`Are you sure you want to delete ${temple.name}?`)) {
      templeStore.deleteTemple(temple.id);
      if (selectedTemple?.id === temple.id) {
        setSelectedTemple(null);
        setServices([]);
        setTempleAdmins([]);
      }
    }
  };

  const handleEditService = (service: PoojaService) => {
    setEditingService(service);
    setShowServiceForm(true);
  };

  const handleDeleteService = (service: PoojaService) => {
    if (confirm(`Are you sure you want to delete ${service.name}?`)) {
      templeStore.deleteService(service.id);
    }
  };

  const handleEditAdmin = (admin: TempleAdmin) => {
    setEditingAdmin(admin);
    setShowAdminForm(true);
  };

  const handleDeleteAdmin = (admin: TempleAdmin) => {
    if (confirm(`Are you sure you want to remove ${admin.adminName} as temple admin?`)) {
      templeAdminStore.deleteTempleAdmin(admin.id);
    }
  };

  const filteredTemples = temples.filter(temple =>
    temple.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    temple.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = templeStore.getStats();
  const adminStats = templeAdminStore.getStats();

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Temple Management</h1>
          <p className="text-gray-600">Manage temples and their pooja services</p>
        </div>
        <button
          onClick={() => {
            setEditingTemple(null);
            setShowTempleForm(true);
          }}
          className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 active:scale-95 flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Temple</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-blue-600">{stats.totalTemples}</div>
          <div className="text-sm text-gray-600">Total Temples</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-green-600">{stats.totalServices}</div>
          <div className="text-sm text-gray-600">Total Services</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-purple-600">{stats.totalBookings}</div>
          <div className="text-sm text-gray-600">Total Bookings</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-orange-600">₹{stats.totalRevenue.toLocaleString()}</div>
          <div className="text-sm text-gray-600">Total Revenue</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-indigo-600">{adminStats.active}</div>
          <div className="text-sm text-gray-600">Temple Admins</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Temples List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Temples</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search temples..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              {filteredTemples.map((temple) => (
                <div
                  key={temple.id}
                  className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedTemple?.id === temple.id ? 'bg-orange-50 border-orange-200' : ''
                  }`}
                  onClick={() => handleTempleSelect(temple)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 mb-1">{temple.name}</h3>
                      <div className="flex items-start space-x-1 mb-2">
                        <MapPin className="w-3 h-3 text-gray-400 mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-gray-600 line-clamp-2">{temple.address}</p>
                      </div>
                      <div className="text-xs text-gray-500">
                        {templeStore.getServicesByTempleId(temple.id).length} services
                        • {templeAdminStore.getAdminsByTempleId(temple.id).length} admins
                      </div>
                    </div>
                    <div className="flex space-x-1 ml-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditTemple(temple);
                        }}
                        className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteTemple(temple);
                        }}
                        className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Temple Details, Services & Admins */}
        <div className="lg:col-span-2">
          {selectedTemple ? (
            <div className="bg-white rounded-2xl shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">{selectedTemple.name}</h2>
                    <div className="flex items-start space-x-2 mb-2">
                      <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-gray-600">{selectedTemple.address}</p>
                    </div>
                    <p className="text-sm text-gray-700">{selectedTemple.description}</p>
                  </div>
                  <div className="flex space-x-2">
                    {activeTab === 'services' && (
                      <button
                        onClick={() => {
                          setEditingService(null);
                          setShowServiceForm(true);
                        }}
                        className="bg-green-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center space-x-2"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add Service</span>
                      </button>
                    )}
                    {activeTab === 'admins' && (
                      <button
                        onClick={() => {
                          setEditingAdmin(null);
                          setShowAdminForm(true);
                        }}
                        className="bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-600 transition-colors flex items-center space-x-2"
                      >
                        <UserPlus className="w-4 h-4" />
                        <span>Add Admin</span>
                      </button>
                    )}
                  </div>
                </div>
                
                {/* Tabs */}
                <div className="border-b border-gray-200 mt-4">
                  <nav className="flex space-x-8">
                    {[
                      { id: 'services', label: 'Services', icon: Clock, count: services.length },
                      { id: 'admins', label: 'Admins', icon: Users, count: templeAdmins.length }
                    ].map((tab) => {
                      const Icon = tab.icon;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id as any)}
                          className={`flex items-center space-x-2 py-3 px-1 border-b-2 font-medium text-sm ${
                            activeTab === tab.id
                              ? 'border-orange-500 text-orange-600'
                              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{tab.label}</span>
                          <span className="bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full text-xs">
                            {tab.count}
                          </span>
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </div>

              <div className="p-6">
                {/* Services Tab */}
                {activeTab === 'services' && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Pooja Services</h3>
                    
                    {services.length > 0 ? (
                      <div className="space-y-4">
                        {services.map((service) => (
                          <div key={service.id} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <h4 className="font-medium text-gray-900 mb-1">{service.name}</h4>
                                <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                                
                                <div className="flex items-center space-x-4 text-sm text-gray-500">
                                  <div className="flex items-center space-x-1">
                                    <Clock className="w-4 h-4" />
                                    <span>{service.duration}</span>
                                  </div>
                                  <span>₹{service.price}</span>
                                  <span>{service.timeSlots.length} time slots</span>
                                </div>
                              </div>
                              
                              <div className="flex space-x-2 ml-4">
                                <button
                                  onClick={() => handleEditService(service)}
                                  className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleDeleteService(service)}
                                  className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                            
                            <div className="mt-3 pt-3 border-t border-gray-100">
                              <div className="flex flex-wrap gap-2">
                                {service.timeSlots.map((slot, index) => (
                                  <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                                    {slot}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <div className="text-4xl mb-4">🕉️</div>
                        <p className="text-gray-600 mb-4">No services added yet</p>
                        <button
                          onClick={() => {
                            setEditingService(null);
                            setShowServiceForm(true);
                          }}
                          className="bg-green-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors"
                        >
                          Add First Service
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Admins Tab */}
                {activeTab === 'admins' && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Temple Administrators</h3>
                    
                    {templeAdmins.length > 0 ? (
                      <div className="space-y-4">
                        {templeAdmins.map((admin) => (
                          <div key={admin.id} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-2">
                                  <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                                    <span className="text-white font-semibold">
                                      {admin.adminName.charAt(0)}
                                    </span>
                                  </div>
                                  <div>
                                    <h4 className="font-medium text-gray-900">{admin.adminName}</h4>
                                    <p className="text-sm text-gray-600">{admin.adminEmail}</p>
                                    <p className="text-xs text-gray-500">{admin.adminPhone}</p>
                                  </div>
                                </div>
                                
                                <div className="flex flex-wrap gap-2 mt-2">
                                  {admin.permissions.manageServices && (
                                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                      Services
                                    </span>
                                  )}
                                  {admin.permissions.manageBookings && (
                                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                      Bookings
                                    </span>
                                  )}
                                  {admin.permissions.viewReports && (
                                    <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                                      Reports
                                    </span>
                                  )}
                                  {admin.permissions.manageTimings && (
                                    <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full">
                                      Timings
                                    </span>
                                  )}
                                </div>
                              </div>
                              
                              <div className="flex space-x-2 ml-4">
                                <button
                                  onClick={() => handleEditAdmin(admin)}
                                  className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleDeleteAdmin(admin)}
                                  className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                            
                            <div className="mt-3 pt-3 border-t border-gray-100">
                              <div className="flex items-center justify-between">
                                <span className={`px-2 py-1 text-xs rounded-full ${
                                  admin.isActive 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-red-100 text-red-800'
                                }`}>
                                  {admin.isActive ? 'Active' : 'Inactive'}
                                </span>
                                <span className="text-xs text-gray-500">
                                  Added: {admin.createdAt.toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <div className="text-4xl mb-4">👥</div>
                        <p className="text-gray-600 mb-4">No temple admins assigned yet</p>
                        <button
                          onClick={() => {
                            setEditingAdmin(null);
                            setShowAdminForm(true);
                          }}
                          className="bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-600 transition-colors"
                        >
                          Add First Admin
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
              <div className="text-6xl mb-4">🏛️</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Temple</h3>
              <p className="text-gray-600">Choose a temple from the list to view and manage its services and admins</p>
            </div>
          )}
        </div>
      </div>

      {/* Temple Form Modal */}
      {showTempleForm && (
        <TempleForm
          temple={editingTemple}
          onClose={() => {
            setShowTempleForm(false);
            setEditingTemple(null);
          }}
          onSave={(temple) => {
            if (editingTemple) {
              templeStore.updateTemple(editingTemple.id, temple);
            } else {
              templeStore.addTemple(temple);
            }
            setShowTempleForm(false);
            setEditingTemple(null);
          }}
        />
      )}

      {/* Service Form Modal */}
      {showServiceForm && selectedTemple && (
        <ServiceForm
          service={editingService}
          templeId={selectedTemple.id}
          onClose={() => {
            setShowServiceForm(false);
            setEditingService(null);
          }}
          onSave={(service) => {
            if (editingService) {
              templeStore.updateService(editingService.id, service);
            } else {
              templeStore.addService({ ...service, templeId: selectedTemple.id });
            }
            setShowServiceForm(false);
            setEditingService(null);
          }}
        />
      )}

      {/* Temple Admin Form Modal */}
      {showAdminForm && selectedTemple && (
        <TempleAdminForm
          templeAdmin={editingAdmin}
          temple={selectedTemple}
          onClose={() => {
            setShowAdminForm(false);
            setEditingAdmin(null);
          }}
          onSave={(admin) => {
            if (editingAdmin) {
              templeAdminStore.updateTempleAdmin(editingAdmin.id, admin);
            } else {
              templeAdminStore.addTempleAdmin(admin);
            }
            setShowAdminForm(false);
            setEditingAdmin(null);
          }}
        />
      )}
    </div>
  );
}