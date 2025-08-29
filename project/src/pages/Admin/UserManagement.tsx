import { useState, useEffect } from 'react';
import { Search, User, Mail, Phone, Calendar, TrendingUp } from 'lucide-react';
import { bookingStore } from '../../lib/booking-store';
import { templeStore } from '../../lib/temple-store';
import { storeManagement } from '../../lib/store-management';

interface AppUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  joinDate: Date;
  totalBookings: number;
  totalSpent: number;
  lastBooking?: Date;
  isActive: boolean;
  priestBookings: any[];
  templeBookings: any[];
  storeOrders: any[];
}

export default function UserManagement() {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedUser, setSelectedUser] = useState<AppUser | null>(null);

  useEffect(() => {
    loadUsers();
    
    const unsubscribePriest = bookingStore.subscribe(loadUsers);
    const unsubscribeTemple = templeStore.subscribe(loadUsers);
    const unsubscribeStore = storeManagement.subscribe(loadUsers);

    return () => {
      unsubscribePriest();
      unsubscribeTemple();
      unsubscribeStore();
    };
  }, []);

  const loadUsers = () => {
    const priestBookings = bookingStore.getBookings();
    const templeBookings = templeStore.getBookings();
    const storeOrders = storeManagement.getOrders();

    // Collect all unique users from bookings and orders
    const userMap = new Map<string, AppUser>();

    // Process priest bookings
    priestBookings.forEach(booking => {
      const key = booking.customerPhone; // Use phone as unique identifier
      if (!userMap.has(key)) {
        userMap.set(key, {
          id: `user-${key}`,
          name: booking.customerName,
          email: booking.customerEmail || '',
          phone: booking.customerPhone,
          joinDate: booking.createdAt,
          totalBookings: 0,
          totalSpent: 0,
          isActive: true,
          priestBookings: [],
          templeBookings: [],
          storeOrders: []
        });
      }
      
      const user = userMap.get(key)!;
      user.priestBookings.push(booking);
      user.totalBookings++;
      user.totalSpent += booking.price;
      
      if (!user.lastBooking || booking.createdAt > user.lastBooking) {
        user.lastBooking = booking.createdAt;
      }
    });

    // Process temple bookings
    templeBookings.forEach(booking => {
      const key = booking.customerPhone;
      if (!userMap.has(key)) {
        userMap.set(key, {
          id: `user-${key}`,
          name: booking.customerName,
          email: booking.customerEmail || '',
          phone: booking.customerPhone,
          joinDate: booking.createdAt,
          totalBookings: 0,
          totalSpent: 0,
          isActive: true,
          priestBookings: [],
          templeBookings: [],
          storeOrders: []
        });
      }
      
      const user = userMap.get(key)!;
      user.templeBookings.push(booking);
      user.totalBookings++;
      user.totalSpent += booking.totalAmount;
      
      if (!user.lastBooking || booking.createdAt > user.lastBooking) {
        user.lastBooking = booking.createdAt;
      }
    });

    // Process store orders
    storeOrders.forEach(order => {
      const key = order.customerPhone;
      if (!userMap.has(key)) {
        userMap.set(key, {
          id: `user-${key}`,
          name: order.customerName,
          email: order.customerEmail || '',
          phone: order.customerPhone,
          joinDate: order.createdAt,
          totalBookings: 0,
          totalSpent: 0,
          isActive: true,
          priestBookings: [],
          templeBookings: [],
          storeOrders: []
        });
      }
      
      const user = userMap.get(key)!;
      user.storeOrders.push(order);
      user.totalSpent += order.total;
      
      if (!user.lastBooking || order.createdAt > user.lastBooking) {
        user.lastBooking = order.createdAt;
      }
    });

    setUsers(Array.from(userMap.values()).sort((a, b) => 
      new Date(b.lastBooking || b.joinDate).getTime() - new Date(a.lastBooking || a.joinDate).getTime()
    ));
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.phone.includes(searchQuery);
    
    const matchesDate = !dateFilter || 
                       user.joinDate.toISOString().split('T')[0] >= dateFilter;
    
    return matchesSearch && matchesDate;
  });

  const stats = {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.isActive).length,
    totalRevenue: users.reduce((sum, u) => sum + u.totalSpent, 0),
    totalBookings: users.reduce((sum, u) => sum + u.totalBookings, 0)
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600">Manage app users and their booking activities</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-blue-600">{stats.totalUsers}</div>
          <div className="text-sm text-gray-600">Total Users</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-green-600">{stats.activeUsers}</div>
          <div className="text-sm text-gray-600">Active Users</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-purple-600">{stats.totalBookings}</div>
          <div className="text-sm text-gray-600">Total Bookings</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-orange-600">₹{stats.totalRevenue.toLocaleString()}</div>
          <div className="text-sm text-gray-600">Total Revenue</div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search users by name, email, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>
        <div className="text-sm text-gray-600">
          Showing {filteredUsers.length} of {users.length} users
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  First Booking
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Bookings
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Spent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Activity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold">
                          {user.name.charAt(0)}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">
                          {user.priestBookings.length} priest • {user.templeBookings.length} temple • {user.storeOrders.length} store
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 flex items-center space-x-1">
                      <Mail className="w-3 h-3 text-gray-400" />
                      <span>{user.email || 'Not provided'}</span>
                    </div>
                    <div className="text-sm text-gray-500 flex items-center space-x-1">
                      <Phone className="w-3 h-3 text-gray-400" />
                      <span>{user.phone}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.joinDate.toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex items-center space-x-1">
                      <span className="font-medium">{user.totalBookings}</span>
                      <TrendingUp className="w-3 h-3 text-green-500" />
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ₹{user.totalSpent.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.lastBooking ? user.lastBooking.toLocaleDateString() : 'Never'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => setSelectedUser(user)}
                      className="text-blue-600 hover:text-blue-900 font-medium"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* No Results */}
        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">👥</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No users found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search criteria</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setDateFilter('');
              }}
              className="bg-orange-500 text-white px-6 py-2 rounded-xl font-medium hover:bg-orange-600 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">User Details - {selectedUser.name}</h2>
              <button
                onClick={() => setSelectedUser(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                ✕
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* User Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-blue-50 rounded-xl p-4">
                  <div className="text-2xl font-bold text-blue-600">{selectedUser.priestBookings.length}</div>
                  <div className="text-sm text-gray-600">Priest Bookings</div>
                </div>
                <div className="bg-purple-50 rounded-xl p-4">
                  <div className="text-2xl font-bold text-purple-600">{selectedUser.templeBookings.length}</div>
                  <div className="text-sm text-gray-600">Temple Bookings</div>
                </div>
                <div className="bg-green-50 rounded-xl p-4">
                  <div className="text-2xl font-bold text-green-600">{selectedUser.storeOrders.length}</div>
                  <div className="text-sm text-gray-600">Store Orders</div>
                </div>
              </div>

              {/* Priest Bookings */}
              {selectedUser.priestBookings.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Priest Bookings</h3>
                  <div className="space-y-3">
                    {selectedUser.priestBookings.map((booking: any) => (
                      <div key={booking.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium text-gray-900">{booking.serviceName}</h4>
                            <p className="text-sm text-gray-600">
                              {new Date(booking.selectedDate).toLocaleDateString()} at {booking.selectedTime}
                            </p>
                            <p className="text-xs text-gray-500">Booking ID: {booking.id}</p>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-gray-900">₹{booking.price.toLocaleString()}</div>
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              booking.status === 'completed' ? 'bg-green-100 text-green-800' :
                              booking.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                              booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {booking.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Temple Bookings */}
              {selectedUser.templeBookings.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Temple Bookings</h3>
                  <div className="space-y-3">
                    {selectedUser.templeBookings.map((booking: any) => (
                      <div key={booking.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium text-gray-900">
                              {templeStore.getServiceById(booking.serviceId)?.name || 'Unknown Service'}
                            </h4>
                            <p className="text-sm text-gray-600">
                              {templeStore.getTempleById(booking.templeId)?.name || 'Unknown Temple'}
                            </p>
                            <p className="text-sm text-gray-600">
                              {new Date(booking.selectedDate).toLocaleDateString()} at {booking.selectedTime}
                            </p>
                            <p className="text-xs text-gray-500">Booking ID: {booking.id}</p>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-gray-900">₹{booking.totalAmount.toLocaleString()}</div>
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              booking.status === 'completed' ? 'bg-green-100 text-green-800' :
                              booking.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                              booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {booking.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Store Orders */}
              {selectedUser.storeOrders.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Store Orders</h3>
                  <div className="space-y-3">
                    {selectedUser.storeOrders.map((order: any) => (
                      <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium text-gray-900">Order #{order.id}</h4>
                            <p className="text-sm text-gray-600">{order.items.length} items</p>
                            <p className="text-sm text-gray-600">
                              {order.createdAt.toLocaleDateString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-gray-900">₹{order.total.toLocaleString()}</div>
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              order.orderStatus === 'delivered' ? 'bg-green-100 text-green-800' :
                              order.orderStatus === 'shipped' ? 'bg-blue-100 text-blue-800' :
                              order.orderStatus === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {order.orderStatus}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}