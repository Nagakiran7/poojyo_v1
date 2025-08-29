import { useState, useEffect } from 'react';
import { Eye, Edit, Search, Filter, Calendar, MapPin, Phone, User } from 'lucide-react';
import { bookingStore, PriestBooking } from '../../lib/booking-store';
import { templeStore } from '../../lib/temple-store';

export default function BookingsList() {
  const [bookings, setBookings] = useState<PriestBooking[]>([]);
  const [templeBookings, setTempleBookings] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'priest' | 'temple'>('priest');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedBooking, setSelectedBooking] = useState<any>(null);

  useEffect(() => {
    loadBookings();
    const unsubscribePriest = bookingStore.subscribe(() => {
      setBookings(bookingStore.getBookings());
    });
    const unsubscribeTemple = templeStore.subscribe(() => {
      setTempleBookings(templeStore.getBookings());
    });

    return () => {
      unsubscribePriest();
      unsubscribeTemple();
    };
  }, []);

  const loadBookings = () => {
    setBookings(bookingStore.getBookings());
    setTempleBookings(templeStore.getBookings());
  };

  const filteredPriestBookings = bookings.filter(booking => {
    const matchesSearch = booking.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         booking.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         booking.customerPhone.includes(searchQuery);
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredTempleBookings = templeBookings.filter(booking => {
    const matchesSearch = booking.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         booking.customerPhone.includes(searchQuery);
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updateBookingStatus = (bookingId: string, newStatus: string) => {
    if (activeTab === 'priest') {
      bookingStore.updateBooking(bookingId, { status: newStatus as any });
    } else {
      templeStore.updateBooking(bookingId, { status: newStatus as any });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bookings Management</h1>
          <p className="text-gray-600">Manage all priest and temple bookings</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-blue-600">
            {activeTab === 'priest' ? bookings.length : templeBookings.length}
          </div>
          <div className="text-sm text-gray-600">Total Bookings</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-yellow-600">
            {activeTab === 'priest' 
              ? bookings.filter(b => b.status === 'pending').length
              : templeBookings.filter(b => b.status === 'pending').length}
          </div>
          <div className="text-sm text-gray-600">Pending</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-green-600">
            {activeTab === 'priest' 
              ? bookings.filter(b => b.status === 'confirmed').length
              : templeBookings.filter(b => b.status === 'confirmed').length}
          </div>
          <div className="text-sm text-gray-600">Confirmed</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-purple-600">
            ₹{(activeTab === 'priest' 
              ? bookings.filter(b => b.status === 'completed').reduce((sum, b) => sum + b.price, 0)
              : templeBookings.filter(b => b.status === 'completed').reduce((sum, b) => sum + b.totalAmount, 0)
            ).toLocaleString()}
          </div>
          <div className="text-sm text-gray-600">Revenue</div>
        </div>
      </div>

      {/* Tabs and Filters */}
      <div className="bg-white rounded-2xl shadow-sm">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'priest', label: 'Priest Bookings', icon: User },
              { id: 'temple', label: 'Temple Bookings', icon: Calendar }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by customer name, phone, or service..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {/* Bookings Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Booking ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer Details
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Service
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date & Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Address
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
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
                {(activeTab === 'priest' ? filteredPriestBookings : filteredTempleBookings).map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {booking.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <div>
                          <div className="text-sm font-medium text-gray-900 flex items-center space-x-1">
                            <User className="w-4 h-4 text-gray-400" />
                            <span>{booking.customerName}</span>
                          </div>
                          <div className="text-sm text-gray-500 flex items-center space-x-1">
                            <Phone className="w-3 h-3 text-gray-400" />
                            <span>{booking.customerPhone}</span>
                          </div>
                          {booking.customerEmail && (
                            <div className="text-xs text-gray-500">{booking.customerEmail}</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {activeTab === 'priest' ? booking.serviceName : 
                         templeStore.getServiceById(booking.serviceId)?.name || 'Unknown Service'}
                      </div>
                      {activeTab === 'temple' && (
                        <div className="text-xs text-gray-500">
                          {templeStore.getTempleById(booking.templeId)?.name || 'Unknown Temple'}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 flex items-center space-x-1">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span>{new Date(booking.selectedDate).toLocaleDateString()}</span>
                      </div>
                      <div className="text-sm text-gray-500">{booking.selectedTime}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 flex items-start space-x-1 max-w-xs">
                        <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                        <span className="line-clamp-2">
                          {activeTab === 'priest' ? booking.customerAddress || 'N/A' : 
                           templeStore.getTempleById(booking.templeId)?.address || 'N/A'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      ₹{(activeTab === 'priest' ? booking.price : booking.totalAmount).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={booking.status}
                        onChange={(e) => updateBookingStatus(booking.id, e.target.value)}
                        className={`px-2 py-1 text-xs rounded-full border-0 focus:ring-2 focus:ring-blue-500 ${getStatusColor(booking.status)}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => setSelectedBooking(booking)}
                        className="text-blue-600 hover:text-blue-900 mr-3"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <Edit className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* No Results */}
          {(activeTab === 'priest' ? filteredPriestBookings : filteredTempleBookings).length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No bookings found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </div>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Booking Details</h2>
              <button
                onClick={() => setSelectedBooking(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                ✕
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Customer Information</h3>
                  <div className="space-y-2 text-sm">
                    <div><strong>Name:</strong> {selectedBooking.customerName}</div>
                    <div><strong>Phone:</strong> {selectedBooking.customerPhone}</div>
                    {selectedBooking.customerEmail && (
                      <div><strong>Email:</strong> {selectedBooking.customerEmail}</div>
                    )}
                    <div><strong>Address:</strong> {selectedBooking.customerAddress || 'N/A'}</div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Booking Information</h3>
                  <div className="space-y-2 text-sm">
                    <div><strong>Booking ID:</strong> {selectedBooking.id}</div>
                    <div><strong>Service:</strong> {selectedBooking.serviceName || 'N/A'}</div>
                    <div><strong>Date:</strong> {new Date(selectedBooking.selectedDate).toLocaleDateString()}</div>
                    <div><strong>Time:</strong> {selectedBooking.selectedTime}</div>
                    <div><strong>Amount:</strong> ₹{(selectedBooking.price || selectedBooking.totalAmount).toLocaleString()}</div>
                  </div>
                </div>
              </div>
              
              {selectedBooking.specialRequests && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Special Requests</h3>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                    {selectedBooking.specialRequests}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}