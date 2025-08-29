import { useState, useEffect, ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Building, 
  ShoppingBag, 
  Settings, 
  LogOut,
  Bot,
  FileText,
  UserCheck
} from 'lucide-react';
import { authStore } from '../../lib/auth-store';

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [currentUser, setCurrentUser] = useState(authStore.getCurrentUser());
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = authStore.subscribe((user) => {
      setCurrentUser(user);
      if (!user) {
        navigate('/admin/login');
      }
    });

    // Check authentication on mount
    if (!authStore.isAuthenticated()) {
      navigate('/admin/login');
    }

    return unsubscribe;
  }, [navigate]);

  const handleLogout = () => {
    authStore.logout();
    navigate('/admin/login');
  };

  // Super Admin Navigation
  const superAdminNavigation = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Bookings', href: '/admin/bookings', icon: Calendar },
    { name: 'Users', href: '/admin/users', icon: Users },
    { name: 'Priests', href: '/admin/priests', icon: UserCheck },
    { name: 'Pooja Services', href: '/admin/services', icon: Settings },
    { name: 'Temples', href: '/admin/temples', icon: Building },
    { name: 'Spiritual Store', href: '/admin/store', icon: ShoppingBag },
    { name: 'AI Config', href: '/admin/ai-config', icon: Bot },
  ];

  // Temple Admin Navigation
  const templeAdminNavigation = [
    { name: 'Dashboard', href: '/admin/temple-dashboard', icon: LayoutDashboard },
  ];

  const navigation = authStore.isSuperAdmin() ? superAdminNavigation : templeAdminNavigation;

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔄</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Loading...</h2>
          <p className="text-gray-600">Please wait while we authenticate your session</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        <div className="flex flex-col w-64">
          <div className="flex flex-col flex-grow bg-white border-r border-gray-200 pt-5 pb-4 overflow-y-auto">
            {/* Logo */}
            <div className="flex items-center flex-shrink-0 px-4">
              <Link to="/" className="flex items-center">
                <img 
                  src="/logo.png" 
                  alt="Poojyo" 
                  className="h-8 w-auto object-contain bg-transparent"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    const fallback = document.createElement('span');
                    fallback.textContent = 'Poojyo';
                    fallback.className = 'text-lg font-semibold text-gray-900';
                    e.target.parentNode?.appendChild(fallback);
                  }}
                />
              </Link>
              <div className="ml-3">
                <h1 className="text-lg font-semibold text-gray-900">
                  {authStore.isSuperAdmin() ? 'Poojyo Admin' : 'Temple Admin'}
                </h1>
                <p className="text-sm text-gray-600">
                  {authStore.isSuperAdmin() ? 'Super Administrator' : currentUser.templeName}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="mt-8 flex-1 px-2 space-y-1">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? 'bg-orange-100 text-orange-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="mr-3 h-5 w-5 flex-shrink-0" />
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* User Info */}
            <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {currentUser.username.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-700">{currentUser.username}</p>
                  <p className="text-xs text-gray-500">
                    {authStore.isSuperAdmin() ? 'Super Administrator' : 'Temple Administrator'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="ml-auto text-gray-400 hover:text-red-600 transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sidebar */}
      <div className="lg:hidden">
        {/* Mobile header */}
        <div className="bg-white shadow-sm border-b border-gray-200 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div>
              <h1 className="text-lg font-semibold text-gray-900">
                {authStore.isSuperAdmin() ? 'Poojyo Admin' : 'Temple Admin'}
              </h1>
              <p className="text-xs text-gray-600">
                {authStore.isSuperAdmin() ? 'Super Administrator' : currentUser.templeName}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="text-gray-400 hover:text-red-600 transition-colors p-2"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile navigation */}
        <div className="bg-white border-b border-gray-200 px-4 py-2">
          <div className="flex space-x-1 overflow-x-auto">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-orange-100 text-orange-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-hidden">
        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          {children}
        </main>
      </div>
    </div>
  );
}