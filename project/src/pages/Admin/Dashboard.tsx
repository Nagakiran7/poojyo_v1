import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Calendar, 
  ShoppingBag, 
  Building, 
  TrendingUp, 
  DollarSign,
  Package,
  UserCheck,
  Settings,
  Bot
} from 'lucide-react';
import { bookingStore } from '../../lib/booking-store';
import { templeStore } from '../../lib/temple-store';
import { storeManagement } from '../../lib/store-management';
import { authStore } from '../../lib/auth-store';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [bookingStats, setBookingStats] = useState(bookingStore.getStats());
  const [templeStats, setTempleStats] = useState(templeStore.getStats());
  const [storeStats, setStoreStats] = useState(storeManagement.getStats());
  const [currentUser, setCurrentUser] = useState(authStore.getCurrentUser());

  useEffect(() => {
    // Check if user is super admin
    if (!authStore.isSuperAdmin()) {
      navigate('/admin/temple-dashboard');
      return;
    }

    const unsubscribeAuth = authStore.subscribe((user) => {
      setCurrentUser(user);
      if (!user || !authStore.isSuperAdmin()) {
        navigate('/admin/login');
      }
    });

    const unsubscribeBookings = bookingStore.subscribe(() => {
      setBookingStats(bookingStore.getStats());
    });

    const unsubscribeTemples = templeStore.subscribe(() => {
      setTempleStats(templeStore.getStats());
    });

    const unsubscribeStore = storeManagement.subscribe(() => {
      setStoreStats(storeManagement.getStats());
    });

    return () => {
      unsubscribeAuth();
      unsubscribeBookings();
      unsubscribeTemples();
      unsubscribeStore();
    };
  }, [navigate]);

  const dashboardCards = [
    {
      title: 'Total Bookings',
      value: bookingStats.total,
      icon: Calendar,
      color: 'bg-blue-500',
      link: '/admin/bookings'
    },
    {
      title: 'Active Temples',
      value: templeStats.totalTemples,
      icon: Building,
      color: 'bg-purple-500',
      link: '/admin/temples'
    },
    {
      title: 'Store Products',
      value: storeStats.totalProducts,
      icon: Package,
      color: 'bg-green-500',
      link: '/admin/store'
    },
    {
      title: 'Store Orders',
      value: storeStats.totalOrders,
      icon: ShoppingBag,
      color: 'bg-orange-500',
      link: '/admin/store/orders'
    },
    {
      title: 'Total Revenue',
      value: `₹${(bookingStats.totalRevenue + storeStats.totalRevenue).toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-emerald-500',
      link: '/admin/reports'
    },
  ];

  const quickActions = [
    {
      title: 'Priest Bookings',
      description: 'View and manage priest service bookings',
      icon: Calendar,
      link: '/admin/bookings',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Manage Priests',
      description: 'Add, edit, and manage priest profiles',
      icon: UserCheck,
      link: '/admin/priests',
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Pooja Services',
      description: 'Manage puja services and pricing',
      icon: Settings,
      link: '/admin/services',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      title: 'Manage Temples',
      description: 'Add, edit, and manage temple listings',
      icon: Building,
      link: '/admin/temples',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      title: 'Spiritual Store',
      description: 'Manage products, categories, and orders',
      icon: ShoppingBag,
      link: '/admin/store',
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'AI Configuration',
      description: 'Configure AI services and endpoints',
      icon: Bot,
      link: '/admin/ai-config',
      color: 'from-pink-500 to-rose-500'
    },
    {
      title: 'Users & Admins',
      description: 'Manage app users and admin accounts',
      icon: Users,
      link: '/admin/users',
      color: 'from-cyan-500 to-blue-500'
    }
  ];

  return (
    <div className="p-6 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with Poojyo.</p>
        </div>
        <Link
          to="/admin/settings"
          className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-medium transition-colors flex items-center space-x-2"
        >
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {dashboardCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Link key={index} to={card.link}>
              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${card.color} rounded-xl flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <TrendingUp className="w-4 h-4 text-green-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                  <p className="text-sm text-gray-600">{card.title}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link key={index} to={action.link}>
                <div className="group cursor-pointer">
                  <div className={`bg-gradient-to-r ${action.color} p-6 rounded-2xl text-white transform transition-all duration-200 group-hover:scale-105 group-active:scale-95 shadow-lg`}>
                    <Icon className="w-10 h-10 mb-4" />
                    <h3 className="text-lg font-semibold mb-2">{action.title}</h3>
                    <p className="text-white/90 text-sm">{action.description}</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Bookings</h3>
            <Link to="/admin/bookings" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {bookingStore.getBookings().slice(0, 5).map((booking) => (
              <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{booking.serviceName}</p>
                  <p className="text-sm text-gray-600">{booking.customerName}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">₹{booking.price}</p>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                    booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {booking.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Store Orders */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Store Orders</h3>
            <Link to="/admin/store/orders" className="text-green-600 hover:text-green-700 text-sm font-medium">
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {storeManagement.getOrders().slice(0, 5).map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Order #{order.id}</p>
                  <p className="text-sm text-gray-600">{order.customerName}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">₹{order.total}</p>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    order.orderStatus === 'delivered' ? 'bg-green-100 text-green-800' :
                    order.orderStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {order.orderStatus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}