import { useState } from 'react';
import { X, CreditCard, Truck, AlertCircle, CheckCircle, Loader } from 'lucide-react';
import { phonePePayment } from '../lib/phonepe-payment';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  orderId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  onPaymentSuccess: (transactionId: string) => void;
  onPaymentFailure: (error: string) => void;
}

export default function PaymentModal({
  isOpen,
  onClose,
  amount,
  orderId,
  customerName,
  customerPhone,
  customerEmail,
  onPaymentSuccess,
  onPaymentFailure
}: PaymentModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<'phonepe' | 'cod'>('phonepe');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'verifying' | 'success' | 'failed'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handlePayment = async () => {
    setIsProcessing(true);
    setPaymentStatus('processing');
    setErrorMessage('');

    try {
      if (selectedMethod === 'phonepe') {
        await processPhonePePayment();
      } else {
        // COD - immediate success
        setPaymentStatus('success');
        setTimeout(() => {
          onPaymentSuccess('COD_ORDER');
        }, 1000);
      }
    } catch (error) {
      console.error('Payment error:', error);
      setPaymentStatus('failed');
      setErrorMessage('Payment processing failed. Please try again.');
    }
  };

  const processPhonePePayment = async () => {
    try {
      const paymentRequest = {
        amount,
        orderId,
        customerName,
        customerPhone: customerPhone.replace(/\D/g, ''), // Remove non-digits
        customerEmail,
        returnUrl: `${window.location.origin}/payment/success`,
        callbackUrl: `${window.location.origin}/api/payment/callback`
      };

      console.log('Initiating PhonePe payment:', paymentRequest);

      // Check if we're in test mode
      if (phonePePayment.isTestMode()) {
        console.log('Test mode detected - using simulation');
        const result = await phonePePayment.simulatePayment(amount);
        
        if (result.success) {
          setPaymentStatus('success');
          setTimeout(() => {
            onPaymentSuccess(result.transactionId || 'TEST_TXN');
          }, 1000);
        } else {
          throw new Error(result.error || 'Payment simulation failed');
        }
      } else {
        // Production mode - use actual PhonePe API
        const result = await phonePePayment.processPayment(paymentRequest);
        
        if (result.success && result.transactionId) {
          setPaymentStatus('verifying');
          
          // Start payment verification polling
          await pollPaymentStatus(result.transactionId);
        } else {
          throw new Error(result.error || 'Payment initiation failed');
        }
      }
    } catch (error) {
      console.error('PhonePe payment error:', error);
      setPaymentStatus('failed');
      setErrorMessage(error instanceof Error ? error.message : 'Payment failed');
      setTimeout(() => {
        onPaymentFailure(errorMessage || 'Payment processing failed');
      }, 2000);
    } finally {
      setIsProcessing(false);
    }
  };

  const pollPaymentStatus = async (transactionId: string) => {
    const maxAttempts = 30; // Poll for up to 5 minutes (30 * 10 seconds)
    let attempts = 0;

    const poll = async () => {
      try {
        attempts++;
        console.log(`Polling payment status - attempt ${attempts}/${maxAttempts}`);
        
        const verification = await phonePePayment.verifyPayment(transactionId);
        
        if (verification.success && verification.status === 'PAYMENT_SUCCESS') {
          setPaymentStatus('success');
          setTimeout(() => {
            onPaymentSuccess(transactionId);
          }, 1000);
          return;
        } else if (verification.status === 'PAYMENT_ERROR' || verification.status === 'PAYMENT_DECLINED') {
          throw new Error(phonePePayment.getPaymentStatusText(verification.status));
        } else if (attempts >= maxAttempts) {
          throw new Error('Payment verification timeout. Please check your payment status.');
        } else {
          // Continue polling
          setTimeout(poll, 10000); // Poll every 10 seconds
        }
      } catch (error) {
        console.error('Payment verification error:', error);
        setPaymentStatus('failed');
        setErrorMessage(error instanceof Error ? error.message : 'Payment verification failed');
        setTimeout(() => {
          onPaymentFailure(errorMessage || 'Payment verification failed');
        }, 2000);
      }
    };

    // Start polling
    setTimeout(poll, 5000); // Wait 5 seconds before first poll
  };

  const getStatusIcon = () => {
    switch (paymentStatus) {
      case 'processing':
        return <Loader className="w-8 h-8 text-blue-600 animate-spin" />;
      case 'verifying':
        return <Loader className="w-8 h-8 text-orange-600 animate-spin" />;
      case 'success':
        return <CheckCircle className="w-8 h-8 text-green-600" />;
      case 'failed':
        return <AlertCircle className="w-8 h-8 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusMessage = () => {
    switch (paymentStatus) {
      case 'processing':
        return selectedMethod === 'phonepe' 
          ? 'Redirecting to PhonePe...' 
          : 'Processing your order...';
      case 'verifying':
        return 'Verifying payment status...';
      case 'success':
        return 'Payment successful!';
      case 'failed':
        return errorMessage || 'Payment failed';
      default:
        return '';
    }
  };

  // Show processing overlay
  if (paymentStatus !== 'idle') {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
        <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-md sm:max-w-lg max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
          <div className="mb-6">
            {getStatusIcon()}
          </div>
          
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
            {paymentStatus === 'success' ? 'Payment Successful!' : 
             paymentStatus === 'failed' ? 'Payment Failed' : 'Processing Payment'}
          </h3>
          
          <p className="text-sm sm:text-base text-gray-600 mb-4">
            {getStatusMessage()}
          </p>

          {paymentStatus === 'processing' && selectedMethod === 'phonepe' && (
            <div className="bg-blue-50 rounded-xl p-3 sm:p-4 mb-4">
              <p className="text-xs sm:text-sm text-blue-800">
                You will be redirected to PhonePe to complete your payment. 
                Please do not close this window.
              </p>
            </div>
          )}

          {paymentStatus === 'verifying' && (
            <div className="bg-orange-50 rounded-xl p-3 sm:p-4 mb-4">
              <p className="text-xs sm:text-sm text-orange-800">
                Please wait while we verify your payment with PhonePe. 
                This may take a few moments.
              </p>
            </div>
          )}

          {paymentStatus === 'failed' && (
            <button
              onClick={() => {
                setPaymentStatus('idle');
                setIsProcessing(false);
                setErrorMessage('');
              }}
              className="w-full sm:w-auto bg-red-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-red-600 transition-colors"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-md sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Choose Payment Method</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            disabled={isProcessing}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          {/* Order Summary */}
          <div className="bg-gray-50 rounded-xl p-3 sm:p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Order Summary</h3>
            <div className="space-y-1 text-xs sm:text-sm">
              <div className="flex justify-between">
                <span>Order ID:</span>
                <span className="font-medium break-all">{orderId}</span>
              </div>
              <div className="flex justify-between">
                <span>Customer:</span>
                <span className="font-medium break-words">{customerName}</span>
              </div>
              <div className="flex justify-between">
                <span>Phone:</span>
                <span className="font-medium break-all">{customerPhone}</span>
              </div>
              <div className="flex justify-between font-semibold text-base sm:text-lg pt-2 border-t">
                <span>Total Amount:</span>
                <span className="text-green-600">₹{amount.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-2 sm:space-y-3">
            <h3 className="font-semibold text-gray-900">Select Payment Method</h3>
            
            {/* PhonePe Payment */}
            <label className="block">
              <input
                type="radio"
                name="paymentMethod"
                value="phonepe"
                checked={selectedMethod === 'phonepe'}
                onChange={(e) => setSelectedMethod(e.target.value as 'phonepe')}
                className="sr-only"
                disabled={isProcessing}
              />
              <div className={`p-3 sm:p-4 rounded-xl border-2 cursor-pointer transition-all ${
                selectedMethod === 'phonepe'
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-purple-300'
              } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-xs sm:text-sm">Pe</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-medium text-gray-900 text-sm sm:text-base">PhonePe Payment</h4>
                    <p className="text-xs sm:text-sm text-gray-600">
                      Pay securely using PhonePe Gateway
                      {phonePePayment.isTestMode() && (
                        <span className="text-orange-600 font-medium"> (Test Mode)</span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </label>

            {/* Cash on Delivery */}
            <label className="block">
              <input
                type="radio"
                name="paymentMethod"
                value="cod"
                checked={selectedMethod === 'cod'}
                onChange={(e) => setSelectedMethod(e.target.value as 'cod')}
                className="sr-only"
                disabled={isProcessing}
              />
              <div className={`p-3 sm:p-4 rounded-xl border-2 cursor-pointer transition-all ${
                selectedMethod === 'cod'
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 hover:border-green-300'
              } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-medium text-gray-900 text-sm sm:text-base">Cash on Delivery</h4>
                    <p className="text-xs sm:text-sm text-gray-600">Pay when your order is delivered</p>
                  </div>
                </div>
              </div>
            </label>
          </div>

          {/* Payment Info */}
          <div className={`rounded-xl p-3 sm:p-4 ${
            selectedMethod === 'phonepe' ? 'bg-purple-50' : 'bg-green-50'
          }`}>
            <h4 className={`font-medium mb-2 ${
              selectedMethod === 'phonepe' ? 'text-purple-900' : 'text-green-900'
            }`}>
              Payment Information
            </h4>
            {selectedMethod === 'phonepe' ? (
              <div className="text-xs sm:text-sm text-purple-800 space-y-1">
                <p>• Secure payment processing via PhonePe</p>
                <p>• UPI, Cards, Net Banking, and Wallets supported</p>
                <p>• Instant payment confirmation</p>
                <p>• SSL encrypted and PCI DSS compliant</p>
                {phonePePayment.isTestMode() && (
                  <div className="mt-2 p-2 bg-orange-100 rounded-lg">
                    <p className="text-orange-800 font-medium">
                      🧪 Test Mode: No real money will be charged
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-xs sm:text-sm text-green-800 space-y-1">
                <p>• Pay in cash when order is delivered</p>
                <p>• No advance payment required</p>
                <p>• Order will be confirmed immediately</p>
                <p>• Available for eligible services and products</p>
              </div>
            )}
          </div>

          {/* Security Notice */}
          <div className="bg-blue-50 rounded-xl p-3 sm:p-4">
            <div className="flex items-start space-x-2">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-xs sm:text-sm text-blue-800">
                <p className="font-medium mb-1">Secure Payment</p>
                <p>Your payment information is protected with bank-level security. We never store your payment details.</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={onClose}
              className="w-full sm:flex-1 bg-gray-200 text-gray-800 py-3 sm:py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
              disabled={isProcessing}
            >
              Cancel
            </button>
            <button
              onClick={handlePayment}
              disabled={isProcessing}
              className={`w-full sm:flex-1 py-3 sm:py-3 rounded-xl font-semibold transition-all duration-200 disabled:opacity-50 ${
                selectedMethod === 'phonepe'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg'
                  : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-lg'
              }`}
            >
              {isProcessing ? (
                <div className="flex items-center justify-center space-x-2">
                  <Loader className="w-4 h-4 animate-spin" />
                  <span>Processing...</span>
                </div>
              ) : (
                selectedMethod === 'phonepe' ? 'Pay with PhonePe' : 'Confirm Order'
              )}
            </button>
          </div>

          {/* PhonePe Branding */}
          {selectedMethod === 'phonepe' && (
            <div className="text-center">
              <p className="text-xs sm:text-xs text-gray-500">
                Powered by PhonePe • Secure Payment Gateway
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}