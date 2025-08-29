import { useState, useEffect } from 'react';
import { Search, Filter, Calendar, MapPin, Phone, Mail, User } from 'lucide-react';
import { bookingStore } from '../lib/booking-store';
import { templeStore } from '../lib/temple-store';
import { storeManagement } from '../lib/store-management';

interface UserOrder {
  id: string;
  type: 'priest' | 'temple' | 'store';
  service: string;
  date: string;
  status: string;
  amount: number;
  statusColor: string;
  details?: any;
}

export default function Orders() {
  const [userPhone, setUserPhone] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [orders, setOrders] = useState<UserOrder[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<UserOrder[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showUserForm, setShowUserForm] = useState(true);

  useEffect(() => {
    if (userPhone || userEmail) {
      loadUserOrders();
    }
  }, [userPhone, userEmail]);

  useEffect(() => {
    filterOrders();
  }, [orders, searchQuery, statusFilter]);

  const loadUserOrders = () => {
    const allOrders: UserOrder[] = [];

    // Get priest bookings
    const priestBookings = bookingStore.getBookings().filter(booking => 
      booking.customerPhone === userPhone || 
      (userEmail && booking.customerEmail === userEmail)
    );

    priestBookings.forEach(booking => {
      allOrders.push({
        id: booking.id,
        type: 'priest',
        service: booking.serviceName,
        date: booking.selectedDate,
        status: booking.status,
        amount: booking.price,
        statusColor: getStatusColor(booking.status),
        details: booking
      });
    });

    // Get temple bookings
    const templeBookings = templeStore.getBookings().filter(booking => 
      booking.customerPhone === userPhone || 
      (userEmail && booking.customerEmail === userEmail)
    );

    templeBookings.forEach(booking => {
      const temple = templeStore.getTempleById(booking.templeId);
      const service = templeStore.getServiceById(booking.serviceId);
      
      allOrders.push({
        id: booking.id,
        type: 'temple',
        service: `${service?.name || 'Unknown Service'} at ${temple?.name || 'Unknown Temple'}`,
        date: booking.selectedDate,
        status: booking.status,
        amount: booking.totalAmount,
        statusColor: getStatusColor(booking.status),
        details: booking
      });
    });

    // Get store orders
    const storeOrders = storeManagement.getOrders().filter(order => 
      order.customerPhone === userPhone || 
      (userEmail && order.customerEmail === userEmail)
    );

    storeOrders.forEach(order => {
      allOrders.push({
        id: order.id,
        type: 'store',
        service: `Store Order (${order.items.length} items)`,
        date: order.createdAt.toISOString().split('T')[0],
        status: order.orderStatus,
        amount: order.total,
        statusColor: getStatusColor(order.orderStatus),
        details: order
      });
    });

    // Sort by date (newest first)
    allOrders.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setOrders(allOrders);
  };

  const filterOrders = () => {
    let filtered = orders;

    if (searchQuery) {
      filtered = filtered.filter(order =>
        order.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.id.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter);
    }

    setFilteredOrders(filtered);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
      case 'delivered':
        return 'text-green-600 bg-green-100';
      case 'confirmed':
      case 'shipped':
        return 'text-blue-600 bg-blue-100';
      case 'pending':
      case 'processing':
        return 'text-yellow-600 bg-yellow-100';
      case 'cancelled':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getOrderIcon = (type: string) => {
    switch (type) {
      case 'priest': return '🕉️';
      case 'temple': return '🏛️';
      case 'store': return '🛍️';
      default: return '📋';
    }
  };

  const getOrderTypeLabel = (type: string) => {
    switch (type) {
      case 'priest': return 'Priest Booking';
      case 'temple': return 'Temple Booking';
      case 'store': return 'Store Order';
      default: return 'Order';
    }
  };

  if (showUserForm) {
    return (
      <div className="p-6 space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">My Orders</h1>
          <p className="text-gray-600">Enter your details to view your order history</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm max-w-md mx-auto">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Access Your Orders</h2>
            <p className="text-sm text-gray-600">Please provide your phone number or email to view your order history</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="tel"
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Enter your phone number"
                />
              </div>
            </div>

            <div className="text-center text-sm text-gray-500">OR</div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Enter your email address"
                />
              </div>
            </div>

            <button
              onClick={() => {
                if (userPhone || userEmail) {
                  setShowUserForm(false);
                } else {
                  alert('Please enter either your phone number or email address');
                }
              }}
              disabled={!userPhone && !userEmail}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              View My Orders
            </button>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-xl">
            <h3 className="text-sm font-semibold text-blue-800 mb-2">Privacy Notice</h3>
            <p className="text-xs text-blue-700">
              We use your phone number or email only to retrieve your order history. 
              Your information is kept secure and private.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
          <p className="text-gray-600">
            Showing orders for {userPhone || userEmail}
          </p>
        </div>
        <button
          onClick={() => {
            setShowUserForm(true);
            setUserPhone('');
            setUserEmail('');
            setOrders([]);
            setFilteredOrders([]);
          }}
          className="bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-medium hover:bg-gray-300 transition-colors"
        >
          Change User
        </button>
      </div>

      {/* Order Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
          <div className="text-2xl font-bold text-green-600">
            {orders.filter(o => o.status === 'completed' || o.status === 'delivered').length}
          </div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
        <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
          <div className="text-2xl font-bold text-blue-600">
            {orders.filter(o => o.status === 'confirmed' || o.status === 'shipped').length}
          </div>
          <div className="text-sm text-gray-600">In Progress</div>
        </div>
        <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
          <div className="text-2xl font-bold text-yellow-600">
            {orders.filter(o => o.status === 'pending' || o.status === 'processing').length}
          </div>
          <div className="text-sm text-gray-600">Pending</div>
        </div>
        <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
          <div className="text-2xl font-bold text-orange-600">
            ₹{orders.reduce((sum, o) => sum + o.amount, 0).toLocaleString()}
          </div>
          <div className="text-sm text-gray-600">Total Spent</div>
        </div>
      </div>

      {/* Search and Filter */}
      {orders.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search orders by service name or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="completed">Completed</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div className="text-sm text-gray-600">
            Showing {filteredOrders.length} of {orders.length} orders
          </div>
        </div>
      )}

      {/* Orders List */}
      {filteredOrders.length > 0 ? (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{getOrderIcon(order.type)}</span>
                    <div>
                      <h3 className="font-semibold text-gray-900">{order.service}</h3>
                      <p className="text-sm text-gray-600">{getOrderTypeLabel(order.type)}</p>
                      <p className="text-xs text-gray-500">Order ID: {order.id}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${order.statusColor}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="text-sm text-gray-600">
                    <div className="flex items-center space-x-1 mb-1">
                      <Calendar className="w-4 h-4" />
                      <span>Date: {new Date(order.date).toLocaleDateString()}</span>
                    </div>
                    {order.details?.selectedTime && (
                      <div className="text-xs text-gray-500">Time: {order.details.selectedTime}</div>
                    )}
                  </div>
                  
                  {order.details?.customerAddress && (
                    <div className="text-sm text-gray-600">
                      <div className="flex items-start space-x-1">
                        <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span className="line-clamp-2">{order.details.customerAddress}</span>
                      </div>
                    </div>
                  )}
                  
                  <div className="text-right">
                    <div className="text-lg font-semibold text-gray-900">₹{order.amount.toLocaleString()}</div>
                    {order.details?.paymentStatus && (
                      <div className="text-xs text-gray-500">
                        Payment: {order.details.paymentStatus}
                      </div>
                    )}
                  </div>
                </div>

                {/* Order-specific details */}
                {order.type === 'store' && order.details?.items && (
                  <div className="border-t pt-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Items Ordered:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {order.details.items.map((item: any, index: number) => (
                        <div key={index} className="flex justify-between items-center text-sm bg-gray-50 p-2 rounded-lg">
                          <span>{item.productName} x{item.quantity}</span>
                          <span className="font-medium">₹{item.total.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                    {order.details.shippingAddress && (
                      <div className="mt-3 text-sm text-gray-600">
                        <strong>Shipping to:</strong> {order.details.shippingAddress}
                      </div>
                    )}
                  </div>
                )}

                {order.details?.specialRequests && (
                  <div className="border-t pt-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Special Requests:</h4>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                      {order.details.specialRequests}
                    </p>
                  </div>
                )}

                {/* Action buttons based on status */}
                <div className="flex justify-end space-x-3 mt-4 pt-4 border-t">
                  {order.status === 'shipped' && order.type === 'store' && (
                    <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                      Track Order
                    </button>
                  )}
                  {(order.status === 'completed' || order.status === 'delivered') && order.type !== 'store' && (
                    <button className="text-sm text-green-600 hover:text-green-700 font-medium">
                      Download Receipt
                    </button>
                  )}
                  {order.status === 'pending' && (
                    <button className="text-sm text-red-600 hover:text-red-700 font-medium">
                      Cancel Order
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📋</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No orders found</h3>
          <p className="text-gray-600 mb-4">
            No orders found for {userPhone || userEmail}. 
            Make sure you've entered the correct phone number or email address.
          </p>
          <button
            onClick={() => setShowUserForm(true)}
            className="bg-orange-500 text-white px-6 py-2 rounded-xl font-medium hover:bg-orange-600 transition-colors"
          >
            Try Different Details
          </button>
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No matching orders</h3>
          <p className="text-gray-600 mb-4">Try adjusting your search or filter criteria</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setStatusFilter('all');
            }}
            className="bg-orange-500 text-white px-6 py-2 rounded-xl font-medium hover:bg-orange-600 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}