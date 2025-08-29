import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const policyLinks = [
    {
      name: 'Terms and Conditions',
      url: '/terms-and-conditions'
    },
    {
      name: 'Refund Policy',
      url: '/refund-policy'
    },
    {
      name: 'Privacy Policy',
      url: '/privacy-policy'
    },
    {
      name: 'Return Policy',
      url: '/return-policy'
    },
    {
      name: 'Shipping Policy',
      url: '/shipping-policy'
    }
  ];

  const companyInfo = {
    name: 'RNAV TECHNOLOGIES PRIVATE LIMITED',
    address: 'NO. 09, NANJAPPA BLD, VEVEKANANDA NGR, SUGATTA, Hunasamaranahalli, Bg North, Bangalore- 562157, Karnataka, India',
    email: 'poojyo.app@gmail.com',
    phone: '+918660162860'
  };

  return (
    <footer className="bg-gradient-to-r from-orange-600 to-red-600 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company Information */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🕉️</span>
              <span className="text-xl font-bold">Poojyo</span>
            </div>
            <p className="text-white/90 text-sm leading-relaxed">
              Your Spiritual Companion, Anytime, Anywhere.
              Connecting devotees with authentic spiritual experiences.
            </p>
            <div className="flex items-center space-x-2">
              <span className="text-lg">🎤</span>
              <span className="text-sm text-white/90">Voice-enabled AI assistant</span>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact Us</h3>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-white/80 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-white/90 leading-relaxed">
                  <div className="font-medium text-white mb-1">{companyInfo.name}</div>
                  <div>{companyInfo.address}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-white/80 flex-shrink-0" />
                <a 
                  href={`mailto:${companyInfo.email}`}
                  className="text-sm text-white/90 hover:text-white transition-colors"
                >
                  {companyInfo.email}
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-white/80 flex-shrink-0" />
                <a 
                  href={`tel:${companyInfo.phone}`}
                  className="text-sm text-white/90 hover:text-white transition-colors"
                >
                  {companyInfo.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Policies */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Policies & Legal</h3>
            <div className="space-y-2">
              {policyLinks.map((policy, index) => (
                <Link
                  key={index}
                  to={policy.url}
                  className="flex items-center space-x-2 text-sm text-white/90 hover:text-white transition-colors group"
                >
                  <span>{policy.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 mt-8 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="text-sm text-white/80">
              © {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-white/80">
              <span>Made with ❤️ for the spiritual community</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}