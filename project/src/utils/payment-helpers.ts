import { VALIDATION_RULES } from '../lib/payment-config';

/**
 * Payment utility functions
 */

export const validatePaymentAmount = (amount: number): { isValid: boolean; error?: string } => {
  if (!amount || amount <= 0) {
    return { isValid: false, error: 'Amount must be greater than 0' };
  }
  
  if (amount < VALIDATION_RULES.minAmount) {
    return { isValid: false, error: `Minimum amount is ₹${VALIDATION_RULES.minAmount}` };
  }
  
  if (amount > VALIDATION_RULES.maxAmount) {
    return { isValid: false, error: `Maximum amount is ₹${VALIDATION_RULES.maxAmount.toLocaleString()}` };
  }
  
  return { isValid: true };
};

export const validatePhoneNumber = (phone: string): { isValid: boolean; error?: string } => {
  if (!phone) {
    return { isValid: false, error: 'Phone number is required' };
  }
  
  const cleanPhone = phone.replace(/\D/g, '');
  
  if (cleanPhone.length !== 10) {
    return { isValid: false, error: 'Phone number must be 10 digits' };
  }
  
  if (!VALIDATION_RULES.phoneNumberRegex.test(cleanPhone)) {
    return { isValid: false, error: 'Invalid Indian mobile number format' };
  }
  
  return { isValid: true };
};

export const validateEmail = (email: string): { isValid: boolean; error?: string } => {
  if (!email) {
    return { isValid: true }; // Email is optional
  }
  
  if (!VALIDATION_RULES.emailRegex.test(email)) {
    return { isValid: false, error: 'Invalid email format' };
  }
  
  return { isValid: true };
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

export const generateOrderId = (prefix: string = 'ORD'): string => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substr(2, 6).toUpperCase();
  return `${prefix}_${timestamp}_${random}`;
};

export const sanitizePhoneNumber = (phone: string): string => {
  // Remove all non-digit characters and ensure it starts with country code
  const cleaned = phone.replace(/\D/g, '');
  
  // If it's a 10-digit number, add India country code
  if (cleaned.length === 10 && cleaned.match(/^[6-9]/)) {
    return `91${cleaned}`;
  }
  
  // If it already has country code
  if (cleaned.length === 12 && cleaned.startsWith('91')) {
    return cleaned;
  }
  
  return cleaned;
};

export const getPaymentMethodIcon = (method: string): string => {
  switch (method.toLowerCase()) {
    case 'phonepe':
      return '💜';
    case 'cod':
      return '🚚';
    case 'upi':
      return '📱';
    case 'card':
      return '💳';
    case 'netbanking':
      return '🏦';
    case 'wallet':
      return '👛';
    default:
      return '💰';
  }
};

export const isValidTransactionId = (txnId: string): boolean => {
  // Basic validation for transaction ID format
  return /^[A-Z0-9_]{10,50}$/.test(txnId);
};

export const getPaymentStatusColor = (status: string): string => {
  switch (status) {
    case 'PAYMENT_SUCCESS':
    case 'SUCCESS':
      return 'text-green-600 bg-green-100';
    case 'PAYMENT_PENDING':
    case 'PENDING':
      return 'text-yellow-600 bg-yellow-100';
    case 'PAYMENT_ERROR':
    case 'PAYMENT_DECLINED':
    case 'FAILED':
      return 'text-red-600 bg-red-100';
    default:
      return 'text-gray-600 bg-gray-100';
  }
};

export const createPaymentRequest = (
  amount: number,
  orderId: string,
  customerName: string,
  customerPhone: string,
  customerEmail?: string
) => {
  return {
    amount,
    orderId,
    customerName,
    customerPhone: sanitizePhoneNumber(customerPhone),
    customerEmail,
    returnUrl: `${window.location.origin}/payment/success`,
    callbackUrl: `${window.location.origin}/api/payment/callback`
  };
};