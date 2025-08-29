import { useState, useEffect } from 'react';
import { Calendar, Users, DollarSign, Clock, MapPin, Phone, Mail, Settings, LogOut, User, Edit, Eye, CreditCard, CheckCircle, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { authStore } from '../../lib/auth-store';
import { templeStore } from '../../lib/temple-store';
import { Temple, PoojaService, TempleBooking } from '../../types/temple';
import PaymentModal from '../../components/PaymentModal';

export default function TempleDashboard() {
  const [currentUser, setCurrentUser] = useState(authStore.getCurrentUser());
  const [temple, setTemple] = useState<Temple | null>(null);
  const [services, setServices] = useState<PoojaService[]>([]);
  const [bookings, setBookings] = useState<TempleBooking[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<TempleBooking | null>(null);
  const [showBookingDetails, setShowBookingDetails] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [editingBooking, setEditingBooking] = useState<TempleBooking | null>(null);
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingBookings: 0,
    confirmedBookings: 0,
    totalRevenue: 0,
    todayBookings: 0
  });
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribeAuth = authStore.subscribe((user) => {
      setCurrentUser(user);
      if (!user || user.role !== 'temple-admin') {
        navigate('/admin/login');
      }
    });

    if (currentUser?.templeId) {
      loadTempleData();
    }

    const unsubscribeTemple = templeStore.subscribe(() => {
      if (currentUser?.templeId) {
        loadTempleData();
      }
    });

    return () => {
      unsubscribeAuth();
      unsubscribeTemple();
    };
  }, [currentUser, navigate]);

  const loadTempleData = () => {
    if (!currentUser?.templeId) return;

    const templeData = templeStore.getTempleById(currentUser.templeId);
    setTemple(templeData || null);

    const templeServices = templeStore.getServicesByTempleId(currentUser.templeId);
    setServices(templeServices);

    const allBookings = templeStore.getBookings();
    const templeBookings = allBookings.filter(booking => booking.templeId === currentUser.templeId);
    setBookings(templeBookings);

    // Calculate stats
    const today = new Date().toISOString().split('T')[0];
    const todayBookings = templeBookings.filter(b => b.selectedDate === today);
    const pendingBookings = templeBookings.filter(b => b.status === 'pending');
    const confirmedBookings = templeBookings.filter(b => b.status === 'confirmed');
    const completedBookings = templeBookings.filter(b => b.status === 'completed');
    const totalRevenue = completedBookings.reduce((sum, b) => sum + b.totalAmount, 0);

    setStats({
      totalBookings: templeBookings.length,
      pendingBookings: pendingBookings.length,
      confirmedBookings: confirmedBookings.length,
      totalRevenue,
      todayBookings: todayBookings.length
    });
  };

  const handleLogout = () => {
    authStore.logout();
    navigate('/admin/login');
  };

  const updateBookingStatus = (bookingId: string, newStatus: string) => {
    templeStore.updateBooking(bookingId, { status: newStatus as any });
  };

  const handleViewBooking = (booking: TempleBooking) => {
    setSelectedBooking(booking);
    setShowBookingDetails(true);
  };

  const handleEditBooking = (booking: TempleBooking) => {
    setEditingBooking(booking);
  };

  const handleCollectPayment = (booking: TempleBooking) => {
    setSelectedBooking(booking);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = (transactionId: string) => {
    if (selectedBooking) {
      templeStore.updateBooking(selectedBooking.id, { 
        paymentStatus: 'paid',
        status: 'confirmed'
      });
      setShowPaymentModal(false);
      setSelectedBooking(null);
      alert(`Payment collected successfully! Transaction ID: ${transactionId}`);
    }
  };

  const handlePaymentFailure = (error: string) => {
    setShowPaymentModal(false);
    alert(`Payment failed: ${error}`);
  };

  const saveBookingChanges = () => {
    if (editingBooking) {
      templeStore.updateBooking(editingBooking.id, editingBooking);
      setEditingBooking(null);
      alert('Booking updated successfully!');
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

  if (!currentUser || !temple) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🏛️</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Loading Temple Data...</h2>
          <p className="text-gray-600">Please wait while we load your temple information</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block">
                <h1 className="text-lg font-semibold text-gray-900">{temple.name}</h1>
                <p className="text-sm text-gray-600">Temple Admin Dashboard</p>
              </div>
              <div className="sm:hidden">
                <h1 className="text-sm font-semibold text-gray-900 truncate max-w-32">{temple.name}</h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-900">{currentUser.username}</p>
                <p className="text-xs text-gray-600">Temple Administrator</p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1 sm:space-x-2 text-gray-600 hover:text-red-600 transition-colors p-2 rounded-lg"
              >
                <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-sm hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-8 max-w-7xl mx-auto">
        {/* Temple Info */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4">
            <img
              src={temple.photos[0] || 'https://images.pexels.com/photos/2007401/pexels-photo-2007401.jpeg?auto=compress&cs=tinysrgb&w=800'}
              alt={temple.name}
              className="w-full sm:w-24 h-32 sm:h-24 object-cover rounded-xl"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/2007401/pexels-photo-2007401.jpeg?auto=compress&cs=tinysrgb&w=800';
              }}
            />
            <div className="flex-1">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{temple.name}</h2>
              <div className="flex items-start space-x-2 mb-2">
                <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-600">{temple.address}</p>
              </div>
              <p className="text-sm text-gray-700">{temple.description}</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
            <div className="text-xl sm:text-2xl font-bold text-blue-600">{stats.totalBookings}</div>
            <div className="text-sm text-gray-600">Total Bookings</div>
          </div>
          <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
            <div className="text-xl sm:text-2xl font-bold text-yellow-600">{stats.pendingBookings}</div>
            <div className="text-sm text-gray-600">Pending</div>
          </div>
          <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
            <div className="text-xl sm:text-2xl font-bold text-green-600">{stats.confirmedBookings}</div>
            <div className="text-sm text-gray-600">Confirmed</div>
          </div>
          <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
            <div className="text-xl sm:text-2xl font-bold text-purple-600">{stats.todayBookings}</div>
            <div className="text-sm text-gray-600">Today's Bookings</div>
          </div>
          <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm col-span-2 sm:col-span-1">
            <div className="text-xl sm:text-2xl font-bold text-orange-600">₹{stats.totalRevenue.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Total Revenue</div>
          </div>
        </div>

        {/* Services and Bookings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Services */}
          <div className="bg-white rounded-2xl shadow-sm">
            <div className="p-4 sm:p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Temple Services</h3>
            </div>
            <div className="p-4 sm:p-6">
              {services.length > 0 ? (
                <div className="space-y-4">
                  {services.map((service) => (
                    <div key={service.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-1">{service.name}</h4>
                          <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-sm text-gray-500">
                            <div className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>{service.duration}</span>
                            </div>
                            <span className="font-medium text-orange-600">₹{service.price}</span>
                          </div>
                        </div>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          service.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {service.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">🕉️</div>
                  <p className="text-gray-600">No services available</p>
                </div>
              )}
            </div>
          </div>

          {/* Recent Bookings */}
          <div className="bg-white rounded-2xl shadow-sm">
            <div className="p-4 sm:p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Recent Bookings</h3>
            </div>
            <div className="p-4 sm:p-6">
              {bookings.length > 0 ? (
                <div className="space-y-4">
                  {bookings.slice(0, 5).map((booking) => {
                    const service = services.find(s => s.id === booking.serviceId);
                    return (
                      <div key={booking.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start space-y-3 sm:space-y-0">
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900 mb-1">
                              {service?.name || 'Unknown Service'}
                            </h4>
                            <div className="text-sm text-gray-600 space-y-1">
                              <div className="flex items-center space-x-1">
                                <User className="w-3 h-3" />
                                <span>{booking.customerName}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Phone className="w-3 h-3" />
                                <span>{booking.customerPhone}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Calendar className="w-3 h-3" />
                                <span>{new Date(booking.selectedDate).toLocaleDateString()} at {booking.selectedTime}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col sm:text-right space-y-2">
                            <div className="font-semibold text-gray-900 mb-2">₹{booking.totalAmount.toLocaleString()}</div>
                            <div className="flex flex-wrap gap-2">
                              <button
                                onClick={() => handleViewBooking(booking)}
                                className="bg-blue-500 text-white px-3 py-1 rounded-lg text-xs font-medium hover:bg-blue-600 transition-colors flex items-center space-x-1"
                              >
                                <Eye className="w-3 h-3" />
                                <span>View</span>
                              </button>
                              {currentUser.permissions.manageBookings && (
                                <>
                                  <button
                                    onClick={() => handleEditBooking(booking)}
                                    className="bg-green-500 text-white px-3 py-1 rounded-lg text-xs font-medium hover:bg-green-600 transition-colors flex items-center space-x-1"
                                  >
                                    <Edit className="w-3 h-3" />
                                    <span>Edit</span>
                                  </button>
                                  {booking.paymentStatus === 'pending' && (
                                    <button
                                      onClick={() => handleCollectPayment(booking)}
                                      className="bg-purple-500 text-white px-2 sm:px-3 py-1 rounded-lg text-xs font-medium hover:bg-purple-600 transition-colors flex items-center space-x-1"
                                    >
                                      <CreditCard className="w-3 h-3" />
                                      <span className="hidden sm:inline">Pay</span>
                                    </button>
                                  )}
                                </>
                              )}
                            </div>
                            {currentUser.permissions.manageBookings ? (
                              <select
                                value={booking.status}
                                onChange={(e) => updateBookingStatus(booking.id, e.target.value)}
                                className={`w-full sm:w-auto px-2 py-1 text-xs rounded-full border-0 focus:ring-2 focus:ring-orange-500 cursor-pointer ${getStatusColor(booking.status)}`}
                              >
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            ) : (
                              <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(booking.status)}`}>
                                {booking.status}
                              </span>
                            )}
                          </div>
                        </div>
                        
                        {booking.specialRequests && (
                          <div className="mt-3 pt-3 border-t border-gray-100">
                            <p className="text-xs text-gray-600">
                              <strong>Special Requests:</strong> {booking.specialRequests}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">📋</div>
                  <p className="text-gray-600">No bookings yet</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* All Bookings Table */}
        <div className="bg-white rounded-2xl shadow-sm mt-8">
          <div className="p-4 sm:p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">All Bookings</h3>
          </div>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Booking ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Service
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date & Time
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
                {bookings.map((booking) => {
                  const service = services.find(s => s.id === booking.serviceId);
                  return (
                    <tr key={booking.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {booking.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{booking.customerName}</div>
                          <div className="text-sm text-gray-500">{booking.customerPhone}</div>
                          {booking.customerEmail && (
                            <div className="text-xs text-gray-500">{booking.customerEmail}</div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {service?.name || 'Unknown Service'}
                        </div>
                        <div className="text-sm text-gray-500">
                          Duration: {service?.duration || 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {new Date(booking.selectedDate).toLocaleDateString()}
                        </div>
                        <div className="text-sm text-gray-500">{booking.selectedTime}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        <div>
                          <div className="font-semibold">₹{booking.totalAmount.toLocaleString()}</div>
                          <div className={`text-xs ${
                            booking.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'
                          }`}>
                            {booking.paymentStatus === 'paid' ? 'Paid' : 'Pending Payment'}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {currentUser.permissions.manageBookings ? (
                          <select
                            value={booking.status}
                            onChange={(e) => updateBookingStatus(booking.id, e.target.value)}
                            className={`px-2 py-1 text-xs rounded-full border-0 focus:ring-2 focus:ring-orange-500 ${getStatusColor(booking.status)}`}
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        ) : (
                          <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(booking.status)}`}>
                            {booking.status}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleViewBooking(booking)}
                            className="text-blue-600 hover:text-blue-900"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          {currentUser.permissions.manageBookings && (
                            <>
                              <button
                                onClick={() => handleEditBooking(booking)}
                                className="text-green-600 hover:text-green-900"
                                title="Edit Booking"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              {booking.paymentStatus === 'pending' && (
                                <button
                                  onClick={() => handleCollectPayment(booking)}
                                  className="text-purple-600 hover:text-purple-900"
                                  title="Collect Payment"
                                >
                                  <CreditCard className="w-4 h-4" />
                                </button>
                              )}
                              <button
                                onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                                className="text-orange-600 hover:text-orange-900"
                                title="Quick Approve"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {bookings.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No bookings yet</h3>
              <p className="text-gray-600">Bookings for your temple will appear here</p>
            </div>
          )}
        </div>
      </div>

      {/* Booking Details Modal */}
      {showBookingDetails && selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Booking Details</h2>
              <button
                onClick={() => setShowBookingDetails(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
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
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Booking Information</h3>
                  <div className="space-y-2 text-sm">
                    <div><strong>Booking ID:</strong> {selectedBooking.id}</div>
                    <div><strong>Service:</strong> {services.find(s => s.id === selectedBooking.serviceId)?.name || 'Unknown'}</div>
                    <div><strong>Date:</strong> {new Date(selectedBooking.selectedDate).toLocaleDateString()}</div>
                    <div><strong>Time:</strong> {selectedBooking.selectedTime}</div>
                    <div><strong>Amount:</strong> ₹{selectedBooking.totalAmount.toLocaleString()}</div>
                    <div><strong>Payment:</strong> 
                      <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                        selectedBooking.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {selectedBooking.paymentStatus}
                      </span>
                    </div>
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

              {currentUser.permissions.manageBookings && (
                <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => {
                      setShowBookingDetails(false);
                      handleEditBooking(selectedBooking);
                    }}
                    className="bg-green-500 text-white px-4 py-2 rounded-xl font-medium hover:bg-green-600 transition-colors flex items-center space-x-2"
                  >
                    <Edit className="w-4 h-4" />
                    <span>Edit Booking</span>
                  </button>
                  {selectedBooking.paymentStatus === 'pending' && (
                    <button
                      onClick={() => {
                        setShowBookingDetails(false);
                        handleCollectPayment(selectedBooking);
                      }}
                      className="bg-purple-500 text-white px-4 py-2 rounded-xl font-medium hover:bg-purple-600 transition-colors flex items-center space-x-2"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Collect Payment</span>
                    </button>
                  )}
                  <button
                    onClick={() => updateBookingStatus(selectedBooking.id, 'confirmed')}
                    className="bg-blue-500 text-white px-4 py-2 rounded-xl font-medium hover:bg-blue-600 transition-colors flex items-center space-x-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Confirm Booking</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Booking Modal */}
      {editingBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Edit Booking</h2>
              <button
                onClick={() => setEditingBooking(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Customer Name
                  </label>
                  <input
                    type="text"
                    value={editingBooking.customerName}
                    onChange={(e) => setEditingBooking({...editingBooking, customerName: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={editingBooking.customerPhone}
                    onChange={(e) => setEditingBooking({...editingBooking, customerPhone: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={editingBooking.customerEmail || ''}
                  onChange={(e) => setEditingBooking({...editingBooking, customerEmail: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    value={editingBooking.selectedDate}
                    onChange={(e) => setEditingBooking({...editingBooking, selectedDate: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Time
                  </label>
                  <select
                    value={editingBooking.selectedTime}
                    onChange={(e) => setEditingBooking({...editingBooking, selectedTime: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    {services.find(s => s.id === editingBooking.serviceId)?.timeSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Special Requests
                </label>
                <textarea
                  value={editingBooking.specialRequests || ''}
                  onChange={(e) => setEditingBooking({...editingBooking, specialRequests: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  rows={3}
                />
              </div>

              <div className="flex space-x-4 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setEditingBooking(null)}
                  className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={saveBookingChanges}
                  className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        amount={selectedBooking?.totalAmount || 0}
        orderId={selectedBooking?.id || ''}
        customerName={selectedBooking?.customerName || ''}
        customerPhone={selectedBooking?.customerPhone || ''}
        customerEmail={selectedBooking?.customerEmail}
        onPaymentSuccess={handlePaymentSuccess}
        onPaymentFailure={handlePaymentFailure}
      />
    </div>
  );
}