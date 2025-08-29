import { Link } from 'react-router-dom';
import { Calendar, Star, ShoppingBag, FileText, Building } from 'lucide-react';

export default function Home() {
  const services = [
    {
      title: 'Book a Priest',
      description: 'Find qualified priests for your puja and ceremonies',
      icon: Calendar,
      href: '/book/priest',
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'Astrology Consultation',
      description: 'Get personalized horoscope and kundli readings',
      icon: Star,
      href: '/consult/astrology',
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Spiritual Store',
      description: 'Sacred items, puja materials, and spiritual accessories',
      icon: ShoppingBag,
      href: '/store',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      title: 'Temple Booking',
      description: 'Book pooja services at verified temples near you',
      icon: Building,
      href: '/temples',
      color: 'from-purple-500 to-indigo-500',
    },
    {
      title: 'My Orders',
      description: 'Track your bookings and purchases',
      icon: FileText,
      href: '/user/orders',
      color: 'from-green-500 to-teal-500',
    },
  ];

  return (
    <div className="p-6 space-y-8">
      {/* Hero Section */}
      <div className="text-center py-8">
        <div className="text-6xl mb-4">🙏</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome to Poojyo
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Your Spiritual Companion, Anytime, Anywhere.
        </p>
        <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-2xl p-4 mb-6">
          <p className="text-sm text-orange-800">
            💬 <strong>Try our AI Assistant:</strong> Tap the microphone icon and say "Book a priest" or "Talk to astrologer"
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <Link key={index} to={service.href}>
              <div className="group cursor-pointer">
                <div className={`bg-gradient-to-r ${service.color} p-6 rounded-2xl text-white transform transition-all duration-200 group-hover:scale-105 group-active:scale-95 shadow-lg`}>
                  <Icon className="w-10 h-10 mb-3" />
                  <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-white/90 text-sm">{service.description}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Features */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Why Choose Poojyo?</h2>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🎤</span>
            <div>
              <h3 className="font-medium text-gray-900">Voice-Enabled AI Assistant</h3>
              <p className="text-sm text-gray-600">Simply speak your needs and get instant assistance</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">📱</span>
            <div>
              <h3 className="font-medium text-gray-900">Cross-Platform Access</h3>
              <p className="text-sm text-gray-600">Works seamlessly on mobile, tablet, and desktop</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🔐</span>
            <div>
              <h3 className="font-medium text-gray-900">Secure & Trusted</h3>
              <p className="text-sm text-gray-600">Safe payments and verified spiritual practitioners</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}