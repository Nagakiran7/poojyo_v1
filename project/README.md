# Poojyo - Cross-Platform Spiritual Services App

A comprehensive spiritual services platform built with React, TypeScript, and Tailwind CSS. Poojyo connects devotees with authentic spiritual experiences including priest bookings, temple services, astrology consultations, and a spiritual store.

## 🌟 Features

### Core Services
- **Priest Booking**: Connect with qualified priests for home ceremonies and pujas
- **Temple Services**: Book pooja services at verified temples across India
- **Astrology Consultations**: AI-powered kundli generation and horoscope readings
- **Spiritual Store**: Authentic spiritual products including rudraksha, gemstones, and puja materials
- **Voice Assistant**: AI-powered voice-enabled spiritual guidance

### Payment Integration
- **PhonePe Gateway**: Fully integrated PhonePe Standard Checkout flow
- **Multiple Payment Options**: UPI, Cards, Net Banking, Wallets
- **Cash on Delivery**: Available for eligible services and products
- **Secure Processing**: Bank-level security with SSL encryption

### Admin Panel
- **Super Admin Dashboard**: Complete platform management
- **Temple Admin Portal**: Individual temple management
- **Booking Management**: Real-time booking tracking and updates
- **Store Management**: Product catalog and order management
- **User Analytics**: Comprehensive user and revenue analytics

## 🚀 Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Payment Gateway**: PhonePe Standard Checkout
- **AI Services**: Custom AI agents for astrology and spiritual guidance

## 💳 Payment Gateway Setup

### PhonePe Integration

The app includes a fully functional PhonePe payment gateway integration:

#### Test Environment (Default)
- **Merchant ID**: `PGTESTPAYUAT`
- **Salt Key**: `099eb0cd-02cf-4e2a-8aca-3e6c6aff0399`
- **Base URL**: `https://api-preprod.phonepe.com/apis/pg-sandbox`

#### Production Setup
1. Register with PhonePe for Business
2. Get your production credentials
3. Update `src/lib/payment-config.ts` with your credentials:
   ```typescript
   PRODUCTION: {
     merchantId: 'YOUR_MERCHANT_ID',
     saltKey: 'YOUR_SALT_KEY',
     saltIndex: 1,
     baseUrl: 'https://api.phonepe.com/apis/hermes'
   }
   ```

#### Features
- **Standard Checkout Flow**: Complete PhonePe integration
- **Payment Verification**: Automatic payment status verification
- **Error Handling**: Comprehensive error handling and user feedback
- **Test Mode**: Built-in test mode for development
- **Security**: HMAC-SHA256 checksum generation using Web Crypto API

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Quick Start
```bash
# Clone the repository
git clone <repository-url>
cd poojyo-spiritual-app

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Configuration
Create a `.env` file for environment-specific settings:
```env
VITE_PHONEPE_MERCHANT_ID=your_merchant_id
VITE_PHONEPE_SALT_KEY=your_salt_key
VITE_API_BASE_URL=your_api_base_url
```

## 📱 App Structure

### User-Facing Features
- **Home Dashboard**: Service overview and quick access
- **Service Booking**: Streamlined booking flow for all services
- **Order Management**: Track bookings and purchases
- **Profile Management**: User account and preferences
- **Voice Assistant**: AI-powered spiritual guidance

### Admin Features
- **Dashboard Analytics**: Revenue, bookings, and user metrics
- **Service Management**: Manage priests, temples, and services
- **Order Processing**: Handle bookings and store orders
- **User Management**: View and manage app users
- **AI Configuration**: Configure AI services and endpoints

## 🔧 Configuration

### Payment Gateway
- Configure PhonePe credentials in `src/lib/payment-config.ts`
- Test mode automatically enabled for development
- Production mode activated based on domain

### AI Services
- Configure AI endpoints in `src/lib/ai-service-manager.ts`
- Includes specialized agents for astrology and general assistance
- Voice recognition and text-to-speech integration

### Data Storage
- Local storage for demo data persistence
- Modular store architecture for easy database integration
- Type-safe data models throughout the application

## 🏗️ Architecture

### Component Structure
```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── lib/                # Business logic and services
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── data/               # Static data and configurations
```

### Key Services
- **Booking Store**: Manages priest and temple bookings
- **Temple Store**: Handles temple and service data
- **Store Management**: E-commerce functionality
- **Auth Store**: Authentication and authorization
- **Voice Service**: Speech recognition and synthesis
- **Payment Service**: PhonePe integration and processing

## 🔒 Security Features

- **Payment Security**: PCI DSS compliant payment processing
- **Data Validation**: Comprehensive input validation
- **Error Handling**: Graceful error handling throughout
- **Authentication**: Secure admin authentication
- **HTTPS**: SSL encryption for all communications

## 📊 Analytics & Monitoring

- **Real-time Dashboards**: Live booking and revenue tracking
- **User Analytics**: User behavior and engagement metrics
- **Payment Monitoring**: Transaction success rates and error tracking
- **Performance Metrics**: App performance and response times

## 🌐 Deployment

### Production Deployment
1. Build the application: `npm run build`
2. Deploy to your hosting platform
3. Configure environment variables
4. Update PhonePe credentials for production
5. Set up SSL certificate

### Supported Platforms
- **Bolt Hosting**: Integrated deployment
- **Netlify**: Static site deployment
- **Vercel**: Serverless deployment
- **Traditional Hosting**: Any static hosting provider

## 📞 Support & Contact

- **Email**: poojyo.app@gmail.com
- **Phone**: +918660162860
- **Company**: RNAV TECHNOLOGIES PRIVATE LIMITED
- **Address**: Bangalore, Karnataka, India

## 📄 Legal

- [Terms and Conditions](/terms-and-conditions)
- [Privacy Policy](/privacy-policy)
- [Refund Policy](/refund-policy)
- [Return Policy](/return-policy)
- [Shipping Policy](/shipping-policy)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is proprietary software owned by RNAV TECHNOLOGIES PRIVATE LIMITED.

---

**Built with ❤️ for the spiritual community**

*Your Spiritual Companion, Anytime, Anywhere.*