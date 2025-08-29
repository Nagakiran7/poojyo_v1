import { useState } from 'react';
import { ArrowLeft, MapPin, Clock, Star, Calendar, User, Phone, Mail } from 'lucide-react';
import { Temple, PoojaService, TempleBooking } from '../types/temple';
import { templeStore } from '../lib/temple-store';
import PaymentModal from './PaymentModal';
import { createPaymentRequest } from '../utils/payment-helpers';

interface TempleDetailsProps {
  temple: Temple;
  onBack: () => void;
}

export default function TempleDetails({ temple, onBack }: TempleDetailsProps) {
  const [services, setServices] = useState<PoojaService[]>(
    templeStore.getServicesByTempleId(temple.id)
  );
  const [selectedService, setSelectedService] = useState<PoojaService | null>(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    phone: '',
    email: '',
    specialRequests: ''
  });

  const handleServiceSelect = (service: PoojaService) => {
    setSelectedService(service);
    setShowBookingForm(true);
  };

  const handleBooking = () => {
    if (!selectedService || !selectedDate || !selectedTime || !customerDetails.name || !customerDetails.phone) {
      alert('Please fill all required fields');
      return;
    }

    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = (transactionId: string) => {
    console.log('Temple booking payment successful:', transactionId);
    
    const booking: Omit<TempleBooking, 'id' | 'createdAt' | 'updatedAt'> = {
      templeId: temple.id,
      serviceId: selectedService!.id,
      customerName: customerDetails.name,
      customerPhone: customerDetails.phone,
      customerEmail: customerDetails.email,
      selectedDate,
      selectedTime,
      specialRequests: customerDetails.specialRequests,
      status: 'confirmed',
      paymentStatus: transactionId === 'COD_ORDER' ? 'pending' : 'paid',
      totalAmount: selectedService!.price
    };

    const newBooking = templeStore.addBooking(booking);
    
    // Update payment status if it's a PhonePe transaction
    if (transactionId !== 'COD_ORDER') {
      templeStore.updateBooking(newBooking.id, { 
        paymentStatus: 'paid'
      });
    }
    
    alert(`Booking confirmed! 
    
Booking ID: ${newBooking.id}
Temple: ${temple.name}
Service: ${selectedService!.name}
Date: ${selectedDate}
Time: ${selectedTime}
Payment: ${transactionId === 'COD_ORDER' ? 'Cash on Delivery' : 'Paid Online'}

You will receive a confirmation call on ${customerDetails.phone} within 2 hours.`);
    
    // Reset form
    setShowPaymentModal(false);
    setShowBookingForm(false);
    setSelectedService(null);
    setSelectedDate('');
    setSelectedTime('');
    setCustomerDetails({
      name: '',
      phone: '',
      email: '',
      specialRequests: ''
    });
  };

  const handlePaymentFailure = (error: string) => {
    console.error('Temple booking payment failed:', error);
    setShowPaymentModal(false);
    alert(`Payment failed: ${error}. Please try again.`);
  };

  if (showBookingForm && selectedService) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowBookingForm(false)}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Book Pooja Service</h1>
        </div>

        {/* Service Summary */}
        <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Booking Summary</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Temple:</span>
              <span className="font-medium">{temple.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Service:</span>
              <span className="font-medium">{selectedService.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Duration:</span>
              <span className="font-medium">{selectedService.duration}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-orange-200">
              <span className="font-semibold">Amount:</span>
              <span className="text-xl font-bold text-orange-600">₹{selectedService.price}</span>
            </div>
          </div>
        </div>

        {/* Customer Details */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Details</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={customerDetails.name}
                  onChange={(e) => setCustomerDetails({...customerDetails, name: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={customerDetails.phone}
                  onChange={(e) => setCustomerDetails({...customerDetails, phone: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Enter your phone number"
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={customerDetails.email}
                onChange={(e) => setCustomerDetails({...customerDetails, email: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Enter your email address"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Special Requests
              </label>
              <textarea
                value={customerDetails.specialRequests}
                onChange={(e) => setCustomerDetails({...customerDetails, specialRequests: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                rows={3}
                placeholder="Any special requests or requirements"
              />
            </div>
          </div>
        </div>

        {/* Date Selection */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Date</h2>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Time Selection */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Time</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {selectedService.timeSlots.map((slot, index) => (
              <label key={index} className="block">
                <input
                  type="radio"
                  name="time"
                  value={slot}
                  checked={selectedTime === slot}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="sr-only"
                />
                <div className={`p-3 text-center rounded-xl border-2 cursor-pointer transition-all text-sm ${
                  selectedTime === slot
                    ? 'border-orange-500 bg-orange-50 text-orange-700'
                    : 'border-gray-200 hover:border-orange-300'
                }`}>
                  {slot}
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <button
            onClick={() => setShowBookingForm(false)}
            className="flex-1 bg-gray-200 text-gray-800 py-4 rounded-xl font-semibold text-lg hover:bg-gray-300 transition-colors"
          >
            Back
          </button>
          <button
            onClick={handleBooking}
            className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95"
          >
            Proceed to Payment
          </button>
        </div>

        {/* Payment Modal */}
        <PaymentModal
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          amount={selectedService.price}
          orderId={`TB${Date.now()}`}
          customerName={customerDetails.name}
          customerPhone={customerDetails.phone}
          customerEmail={customerDetails.email}
          onPaymentSuccess={handlePaymentSuccess}
          onPaymentFailure={handlePaymentFailure}
        />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Temple Details</h1>
      </div>

      {/* Temple Images */}
      <div className="relative h-64 rounded-2xl overflow-hidden">
        <img
          src={temple.photos[0] || 'https://images.pexels.com/photos/2007401/pexels-photo-2007401.jpeg?auto=compress&cs=tinysrgb&w=800'}
          alt={temple.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/2007401/pexels-photo-2007401.jpeg?auto=compress&cs=tinysrgb&w=800';
          }}
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="text-sm font-medium">4.8 (124 reviews)</span>
          </div>
        </div>
      </div>

      {/* Temple Info */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">{temple.name}</h2>
        
        <div className="flex items-start space-x-2 mb-4">
          <MapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
          <p className="text-gray-600">{temple.address}</p>
        </div>

        <p className="text-gray-700 leading-relaxed">{temple.description}</p>
      </div>

      {/* Available Services */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Available Pooja Services</h2>
        
        {services.length > 0 ? (
          <div className="space-y-4">
            {services.map((service) => (
              <div key={service.id} className="border border-gray-200 rounded-xl p-4 hover:border-orange-300 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{service.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{service.duration}</span>
                      </div>
                      <span>•</span>
                      <span>{service.timeSlots.length} time slots available</span>
                    </div>
                  </div>
                  
                  <div className="text-right ml-4">
                    <div className="text-2xl font-bold text-orange-600 mb-2">
                      ₹{service.price}
                    </div>
                    <button
                      onClick={() => handleServiceSelect(service)}
                      className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-xl font-medium hover:shadow-lg transition-all duration-200 active:scale-95"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
                
                <div className="pt-3 border-t border-gray-100">
                  <p className="text-sm text-gray-600 mb-2">Available Times:</p>
                  <div className="flex flex-wrap gap-2">
                    {service.timeSlots.map((slot, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                        {slot}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">🕉️</div>
            <p className="text-gray-600">No services available at this temple currently.</p>
          </div>
        )}
      </div>

      {/* Temple Features */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Temple Features</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl mb-2">🙏</div>
            <p className="text-sm text-gray-600">Daily Aarti</p>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-2">🎵</div>
            <p className="text-sm text-gray-600">Bhajan Sessions</p>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-2">🍯</div>
            <p className="text-sm text-gray-600">Prasadam</p>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-2">📿</div>
            <p className="text-sm text-gray-600">Spiritual Items</p>
          </div>
        </div>
      </div>
    </div>
  );
}