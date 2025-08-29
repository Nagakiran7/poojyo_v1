import { PaymentRequest, PaymentResponse } from '../types/admin';
import { getCurrentConfig } from './payment-config';
import { validatePaymentAmount, validatePhoneNumber, validateEmail } from '../utils/payment-helpers';

class PhonePePaymentService {
  private config = getCurrentConfig();

  async initiatePayment(paymentRequest: PaymentRequest): Promise<PaymentResponse> {
    try {
      // Validate payment request
      const validation = this.validatePaymentRequest(paymentRequest);
      if (!validation.isValid) {
        return {
          success: false,
          error: validation.error || 'Invalid payment request'
        };
      }

      // Create unique merchant transaction ID
      const merchantTransactionId = `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // Create payment payload
      const payload = {
        merchantId: this.config.merchantId,
        merchantTransactionId: merchantTransactionId,
        merchantUserId: `USER_${Date.now()}`,
        amount: paymentRequest.amount * 100, // Convert to paise
        redirectUrl: `${paymentRequest.returnUrl}?txnId=${merchantTransactionId}`,
        redirectMode: 'POST',
        callbackUrl: `${window.location.origin}/api/payment/callback`,
        mobileNumber: paymentRequest.customerPhone.replace(/\D/g, ''), // Remove non-digits
        paymentInstrument: {
          type: 'PAY_PAGE'
        }
      };

      console.log('PhonePe Payment Payload:', payload);

      console.log('PhonePe Payment Payload:', payload);

      // Encode payload to base64
      const base64Payload = btoa(JSON.stringify(payload));
      
      // Create checksum
      const checksum = await this.generateChecksum(base64Payload + '/pg/v1/pay' + this.config.saltKey);

      console.log('PhonePe Request:', {
        base64Payload,
        checksum: checksum + '###' + this.config.saltIndex
      });

      console.log('PhonePe Request:', {
        base64Payload,
        checksum: checksum + '###' + this.config.saltIndex
      });

      // Make API call to PhonePe
      const response = await fetch(`${this.config.baseUrl}/pg/v1/pay`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-VERIFY': checksum + '###' + this.config.saltIndex,
          'accept': 'application/json'
        },
        body: JSON.stringify({
          request: base64Payload
        })
      });

      const result = await response.json();
      console.log('PhonePe Response:', result);

      if (response.ok && result.success) {
        return {
          success: true,
          transactionId: merchantTransactionId,
          paymentUrl: result.data.instrumentResponse.redirectInfo.url
        };
      } else {
        return {
          success: false,
          error: result.message || 'Payment initiation failed'
        };
      }
    } catch (error) {
      console.error('PhonePe payment error:', error);
      return {
        success: false,
        error: 'Payment processing failed. Please try again.'
      };
    }
  }

  async verifyPayment(transactionId: string): Promise<{ success: boolean; status: string; amount?: number }> {
    try {
      // Create verification request
      const requestUrl = `/pg/v1/status/${this.config.merchantId}/${transactionId}`;
      const checksum = await this.generateChecksum(requestUrl + this.config.saltKey);

      console.log('Verifying payment:', transactionId);

      const response = await fetch(`${this.config.baseUrl}${requestUrl}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-VERIFY': checksum + '###' + this.config.saltIndex,
          'X-MERCHANT-ID': this.config.merchantId,
          'accept': 'application/json'
        }
      });

      const result = await response.json();
      console.log('PhonePe Verification Response:', result);

      if (response.ok && result.success) {
        return {
          success: true,
          status: result.data.state,
          amount: result.data.amount ? result.data.amount / 100 : undefined // Convert from paise
        };
      } else {
        return {
          success: false,
          status: 'VERIFICATION_FAILED'
        };
      }
    } catch (error) {
      console.error('Payment verification error:', error);
      return {
        success: false,
        status: 'ERROR'
      };
    }
  }

  private async generateChecksum(payload: string): Promise<string> {
    try {
      // Use Web Crypto API for SHA-256 HMAC
      const encoder = new TextEncoder();
      const keyData = encoder.encode(this.config.saltKey);
      const messageData = encoder.encode(payload);

      const cryptoKey = await crypto.subtle.importKey(
        'raw',
        keyData,
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
      );

      const signature = await crypto.subtle.sign('HMAC', cryptoKey, messageData);
      const hashArray = Array.from(new Uint8Array(signature));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      
      return hashHex;
    } catch (error) {
      console.error('Checksum generation error:', error);
      throw new Error('Failed to generate checksum');
    }
  }

  async processPayment(paymentRequest: PaymentRequest): Promise<PaymentResponse> {
    try {
      console.log('Processing PhonePe payment:', paymentRequest);
      
      // Initiate payment
      const initiationResult = await this.initiatePayment(paymentRequest);
      
      if (!initiationResult.success) {
        return initiationResult;
      }

      // Return success with transaction ID for tracking
      return {
        success: true,
        transactionId: initiationResult.transactionId,
        paymentUrl: initiationResult.paymentUrl
      };
    } catch (error) {
      console.error('Payment processing error:', error);
      return {
        success: false,
        error: 'Payment processing failed. Please try again.'
      };
    }
  }

  private validatePaymentRequest(request: PaymentRequest): { isValid: boolean; error?: string } {
    // Validate amount
    const amountValidation = validatePaymentAmount(request.amount);
    if (!amountValidation.isValid) {
      return amountValidation;
    }

    // Validate phone number
    const phoneValidation = validatePhoneNumber(request.customerPhone);
    if (!phoneValidation.isValid) {
      return phoneValidation;
    }

    // Validate email if provided
    if (request.customerEmail) {
      const emailValidation = validateEmail(request.customerEmail);
      if (!emailValidation.isValid) {
        return emailValidation;
      }
    }

    // Validate required fields
    if (!request.customerName || request.customerName.trim().length < 2) {
      return { isValid: false, error: 'Customer name must be at least 2 characters' };
    }

    if (!request.orderId || request.orderId.trim().length < 3) {
      return { isValid: false, error: 'Order ID is required' };
    }

    return { isValid: true };
  }

  // Get payment status text
  getPaymentStatusText(status: string): string {
    switch (status) {
      case 'PAYMENT_SUCCESS':
        return 'Payment Successful';
      case 'PAYMENT_ERROR':
        return 'Payment Failed';
      case 'PAYMENT_PENDING':
        return 'Payment Pending';
      case 'PAYMENT_DECLINED':
        return 'Payment Declined';
      case 'INTERNAL_SERVER_ERROR':
        return 'Server Error';
      default:
        return 'Unknown Status';
    }
  }

  // Format amount for display
  formatAmount(amount: number): string {
    return `₹${amount.toLocaleString()}`;
  }

  // Utility method to check if we're in test mode
  isTestMode(): boolean {
    return this.config.merchantId === 'PGTESTPAYUAT' || 
           this.config.baseUrl.includes('preprod') || 
           this.config.baseUrl.includes('sandbox');
  }
}

export const phonePePayment = new PhonePePaymentService();