import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CheckCircle, AlertCircle, Home, FileText, Loader } from 'lucide-react';
import { phonePePayment } from '../lib/phonepe-payment';

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [paymentStatus, setPaymentStatus] = useState<'verifying' | 'success' | 'failed'>('verifying');
  const [transactionDetails, setTransactionDetails] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const txnId = searchParams.get('txnId');
    const status = searchParams.get('status');
    
    if (txnId) {
      verifyPayment(txnId);
    } else if (status === 'success') {
      // Direct success (for COD or other methods)
      setPaymentStatus('success');
      setTransactionDetails({
        transactionId: 'COD_ORDER',
        amount: 0,
        status: 'SUCCESS'
      });
    } else {
      setPaymentStatus('failed');
      setErrorMessage('Invalid payment session');
    }
  }, [searchParams]);

  const verifyPayment = async (transactionId: string) => {
    try {
      console.log('Verifying payment on success page:', transactionId);
      
      const verification = await phonePePayment.verifyPayment(transactionId);
      
      if (verification.success && verification.status === 'PAYMENT_SUCCESS') {
        setPaymentStatus('success');
        setTransactionDetails({
          transactionId,
          amount: verification.amount || 0,
          status: verification.status
        });
      } else {
        setPaymentStatus('failed');
        setErrorMessage(
          phonePePayment.getPaymentStatusText(verification.status) || 
          'Payment verification failed'
        );
      }
    } catch (error) {
      console.error('Payment verification error:', error);
      setPaymentStatus('failed');
      setErrorMessage('Unable to verify payment status');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 text-center">
        {paymentStatus === 'verifying' && (
          <>
            <div className="mb-6">
              <Loader className="w-16 h-16 text-blue-600 animate-spin mx-auto" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Verifying Payment</h1>
            <p className="text-gray-600 mb-6">
              Please wait while we verify your payment with PhonePe...
            </p>
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-sm text-blue-800">
                This may take a few moments. Please do not refresh or close this page.
              </p>
            </div>
          </>
        )}

        {paymentStatus === 'success' && (
          <>
            <div className="mb-6">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Payment Successful!</h1>
            <p className="text-gray-600 mb-6">
              Your payment has been processed successfully. You will receive a confirmation shortly.
            </p>
            
            {transactionDetails && (
              <div className="bg-green-50 rounded-xl p-4 mb-6">
                <h3 className="font-semibold text-green-800 mb-2">Transaction Details</h3>
                <div className="text-sm text-green-700 space-y-1">
                  <div className="flex justify-between">
                    <span>Transaction ID:</span>
                    <span className="font-medium">{transactionDetails.transactionId}</span>
                  </div>
                  {transactionDetails.amount > 0 && (
                    <div className="flex justify-between">
                      <span>Amount:</span>
                      <span className="font-medium">₹{transactionDetails.amount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <span className="font-medium">
                      {transactionDetails.transactionId === 'COD_ORDER' ? 'Order Confirmed' : 'Payment Success'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-3">
              <button
                onClick={() => navigate('/user/orders')}
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <FileText className="w-5 h-5" />
                <span>View My Orders</span>
              </button>
              
              <button
                onClick={() => navigate('/')}
                className="w-full bg-gray-200 text-gray-800 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors flex items-center justify-center space-x-2"
              >
                <Home className="w-5 h-5" />
                <span>Back to Home</span>
              </button>
            </div>
          </>
        )}

        {paymentStatus === 'failed' && (
          <>
            <div className="mb-6">
              <AlertCircle className="w-16 h-16 text-red-600 mx-auto" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Payment Failed</h1>
            <p className="text-gray-600 mb-6">
              {errorMessage || 'Your payment could not be processed. Please try again.'}
            </p>
            
            <div className="bg-red-50 rounded-xl p-4 mb-6">
              <h3 className="font-semibold text-red-800 mb-2">What happened?</h3>
              <p className="text-sm text-red-700">
                {errorMessage || 'The payment was not completed successfully. This could be due to insufficient funds, network issues, or payment cancellation.'}
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => window.history.back()}
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
              >
                Try Again
              </button>
              
              <button
                onClick={() => navigate('/')}
                className="w-full bg-gray-200 text-gray-800 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors flex items-center justify-center space-x-2"
              >
                <Home className="w-5 h-5" />
                <span>Back to Home</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}