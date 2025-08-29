import { useState, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mic, User, Home, Calendar, Star, ShoppingBag, FileText, Building } from 'lucide-react';
import VoiceAssistant from './VoiceAssistant';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const [showVoiceAssistant, setShowVoiceAssistant] = useState(false);

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Priests', href: '/book/priest', icon: Calendar },
    { name: 'Astrology', href: '/consult/astrology', icon: Star },
    { name: 'Store', href: '/store', icon: ShoppingBag },
    { name: 'Temples', href: '/temples', icon: Building },
    { name: 'Orders', href: '/user/orders', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center">
              <img 
                src="/logo copy.png" 
                alt="Poojyo" 
                className="h-8 w-auto sm:h-10 md:h-12 lg:h-14 object-contain transition-transform hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  const fallback = document.createElement('span');
                  fallback.textContent = 'Poojyo';
                  fallback.className = 'text-xl font-bold text-white';
                  e.target.parentNode?.appendChild(fallback);
                }}
              />
            </Link>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowVoiceAssistant(true)}
                className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-200 active:scale-95"
                aria-label="Voice Assistant"
              >
                <Mic className="w-5 h-5" />
              </button>
              
              <Link
                to="/user/profile"
                className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-200"
              >
                <User className="w-5 h-5" />
              </Link>
              
              <Link
                to="/admin/login"
                className="text-xs bg-white/20 hover:bg-white/30 px-2 py-1 rounded-lg transition-all duration-200"
              >
                Admin
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        {children}
      </main>

      {/* Footer */}
      <Footer />

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 sticky bottom-0 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-around py-2">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'text-orange-600 bg-orange-50'
                      : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50'
                  }`}
                >
                  <Icon className="w-5 h-5 mb-1" />
                  <span className="text-xs font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Voice Assistant Modal */}
      {showVoiceAssistant && (
        <VoiceAssistant onClose={() => setShowVoiceAssistant(false)} />
      )}
    </div>
  );
}