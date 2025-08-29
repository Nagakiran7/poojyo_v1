/**
 * PhonePe Payment Configuration
 * 
 * IMPORTANT: Replace these with your actual PhonePe credentials for production
 */

export const PHONEPE_CONFIG = {
  // Test Environment (Sandbox)
  TEST: {
    merchantId: 'TEST-M23NAC66AUXLV_25082',
    saltKey: 'YWFlNTNiZWUtMjhjNi00ODMwLWJkMzctY2ZmNGNhYTIwYTE2',
    saltIndex: 1,
    baseUrl: window.location.hostname === 'localhost' ? '/api/phonepe/apis/pg-sandbox' : 'https://api-preprod.phonepe.com/apis/pg-sandbox'
  },
  
  // Production Environment
  PRODUCTION: {
    merchantId: 'TEST-M23NAC66AUXLV_25082', // Replace with actual merchant ID
    saltKey: 'YWFlNTNiZWUtMjhjNi00ODMwLWJkMzctY2ZmNGNhYTIwYTE2', // Replace with actual salt key
    saltIndex: 1,
    baseUrl: window.location.hostname === 'localhost' ? '/api/phonepe/apis/hermes' : 'https://api.phonepe.com/apis/hermes'
  }
};

// Environment detection
export const isProduction = () => {
  return window.location.hostname !== 'localhost' && 
         !window.location.hostname.includes('bolt.host') &&
         !window.location.hostname.includes('netlify.app');
};

// Get current config based on environment
export const getCurrentConfig = () => {
  return isProduction() ? PHONEPE_CONFIG.PRODUCTION : PHONEPE_CONFIG.TEST;
};

// Payment method configuration
export const PAYMENT_METHODS = {
  PHONEPE: {
    name: 'PhonePe',
    description: 'Pay securely using PhonePe Gateway',
    icon: 'Pe',
    color: 'purple',
    supportedInstruments: ['UPI', 'Cards', 'Net Banking', 'Wallets']
  },
  COD: {
    name: 'Cash on Delivery',
    description: 'Pay when your order is delivered',
    icon: 'truck',
    color: 'green',
    supportedInstruments: ['Cash']
  }
};

// Transaction status mapping
export const TRANSACTION_STATUS = {
  PAYMENT_SUCCESS: 'Payment Successful',
  PAYMENT_ERROR: 'Payment Failed',
  PAYMENT_PENDING: 'Payment Pending',
  PAYMENT_DECLINED: 'Payment Declined',
  INTERNAL_SERVER_ERROR: 'Server Error',
  TRANSACTION_NOT_FOUND: 'Transaction Not Found'
};

// Validation rules
export const VALIDATION_RULES = {
  minAmount: 1, // Minimum ₹1
  maxAmount: 200000, // Maximum ₹2,00,000 per transaction
  phoneNumberRegex: /^[6-9]\d{9}$/, // Indian mobile number format
  emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
};