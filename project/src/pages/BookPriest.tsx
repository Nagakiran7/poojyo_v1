import { useState, useMemo, useEffect } from 'react';
import { Search, Filter, Clock, Users, CheckCircle } from 'lucide-react';
import { pujaServices, pujaCategories, PujaService } from '../data/puja-services';
import { bookingStore } from '../lib/booking-store';
import PaymentModal from '../components/PaymentModal';
import { createPaymentRequest } from '../utils/payment-helpers';

export default function BookPriest() {
  const [selectedPuja, setSelectedPuja] = useState<PujaService | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [displayCount, setDisplayCount] = useState(10);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    specialRequests: ''
  });

  const timeSlots = [
    '6:00 AM - 8:00 AM',
    '8:00 AM - 10:00 AM', 
    '10:00 AM - 12:00 PM',
    '12:00 PM - 2:00 PM',
    '2:00 PM - 4:00 PM',
    '4:00 PM - 6:00 PM',
    '6:00 PM - 8:00 PM',
    '8:00 PM - 10:00 PM',
  ];

  // Filter and search logic
  const filteredServices = useMemo(() => {
    let filtered = pujaServices;

    // Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(service => service.category === selectedCategory);
    }

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(service =>
        service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [searchTerm, selectedCategory]);

  // Lazy loading - display limited services initially
  const displayedServices = filteredServices.slice(0, displayCount);

  const loadMore = () => {
    setDisplayCount(prev => Math.min(prev + 10, filteredServices.length));
  };

  const handleServiceSelect = (service: PujaService) => {
    setSelectedPuja(service);
    setShowBookingForm(true);
  };

  const handleBooking = () => {
    if (!selectedPuja || !selectedDate || !selectedTime || !customerDetails.name || !customerDetails.phone) {
      alert('Please fill all required fields');
      return;
    }
    
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = (transactionId: string) => {
    console.log('Priest booking payment successful:', transactionId);
    
    // Store booking in the booking store
    const booking = bookingStore.addBooking({
      serviceId: selectedPuja!.id,
      serviceName: selectedPuja!.name,
      customerName: customerDetails.name,
      customerPhone: customerDetails.phone,
      customerEmail: customerDetails.email,
      customerAddress: customerDetails.address,
      selectedDate: selectedDate,
      selectedTime: selectedTime,
      specialRequests: customerDetails.specialRequests,
      price: selectedPuja!.price,
    });
    
    // Update payment status if it's a PhonePe transaction
    if (transactionId !== 'COD_ORDER') {
      bookingStore.updateBooking(booking.id, { 
        paymentStatus: 'paid'
      });
    }
    
    alert(`Booking confirmed! 
    
Booking ID: ${booking.id}
Service: ${selectedPuja!.name}
Date: ${selectedDate}
Time: ${selectedTime}
Payment: ${transactionId === 'COD_ORDER' ? 'Cash on Delivery' : 'Paid Online'}

We will send you a confirmation within 12 hours with priest details and final arrangements. You will receive a call on ${customerDetails.phone} for confirmation.`);
    
    // Reset form
    setShowPaymentModal(false);
    setShowBookingForm(false);
    setSelectedPuja(null);
    setSelectedDate('');
    setSelectedTime('');
    setCustomerDetails({
      name: '',
      phone: '',
      email: '',
      address: '',
      specialRequests: ''
    });
  };

  const handlePaymentFailure = (error: string) => {
    console.error('Priest booking payment failed:', error);
    setShowPaymentModal(false);
    alert(`Payment failed: ${error}. Please try again.`);
  };

  if (showBookingForm && selectedPuja) {
    return (
      <div className="p-6 space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Complete Your Booking</h1>
          <p className="text-gray-600">Fill in the details to book your puja service</p>
        </div>

        {/* Selected Service Summary */}
        <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Selected Service</h2>
          <div className="space-y-2">
            <h3 className="font-semibold text-orange-700">{selectedPuja.name}</h3>
            <p className="text-sm text-gray-600">{selectedPuja.description}</p>
            <div className="flex justify-between items-center pt-2">
              <span className="text-sm text-gray-600">Duration: {selectedPuja.duration}</span>
              <span className="text-xl font-bold text-orange-600">₹{selectedPuja.price.toLocaleString()}</span>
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
                Complete Address *
              </label>
              <textarea
                value={customerDetails.address}
                onChange={(e) => setCustomerDetails({...customerDetails, address: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                rows={3}
                placeholder="Enter your complete address where puja will be performed"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Special Requests or Requirements
              </label>
              <textarea
                value={customerDetails.specialRequests}
                onChange={(e) => setCustomerDetails({...customerDetails, specialRequests: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                rows={2}
                placeholder="Any special requirements or requests for the puja"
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
            {timeSlots.map((slot, index) => (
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

        {/* Service Requirements */}
        <div className="bg-blue-50 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Service Includes</h2>
          <div className="space-y-2">
            {selectedPuja.includes.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm text-gray-700">{item}</span>
              </div>
            ))}
          </div>
          
          <h3 className="text-md font-semibold text-gray-900 mt-4 mb-2">Please Arrange</h3>
          <div className="space-y-2">
            {selectedPuja.requirements.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-orange-500 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                </div>
                <span className="text-sm text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>


        {/* Action Buttons */}
        <div className="flex space-x-4">
          <button
            onClick={() => setShowBookingForm(false)}
            className="flex-1 bg-gray-200 text-gray-800 py-4 rounded-xl font-semibold text-lg hover:bg-gray-300 transition-colors"
          >
            Back to Services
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
          amount={selectedPuja.price}
          orderId={`PB${Date.now()}`}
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
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Book a Priest</h1>
        <p className="text-gray-600">Choose from our comprehensive list of puja services</p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search for puja services..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Filter Toggle */}
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">
            Showing {displayedServices.length} of {filteredServices.length} services
          </span>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-xl hover:bg-orange-200 transition-colors"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>

        {/* Category Filters */}
        {showFilters && (
          <div className="border-t pt-4">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Categories</h3>
            <div className="flex flex-wrap gap-2">
              {pujaCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    selectedCategory === category
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-orange-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Services List */}
      <div className="space-y-4">
        {displayedServices.map((service) => (
          <div key={service.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
                  <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full">
                    {service.category}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{service.description}</p>
                
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>Professional Priest</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right ml-4">
                <div className="text-2xl font-bold text-orange-600 mb-2">
                  ₹{service.price.toLocaleString()}
                </div>
                <button
                  onClick={() => handleServiceSelect(service)}
                  className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-xl font-medium hover:shadow-lg transition-all duration-200 active:scale-95"
                >
                  Book Now
                </button>
              </div>
            </div>
            
            {/* Service Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Includes:</h4>
                <ul className="text-xs text-gray-600 space-y-1">
                  {service.includes.slice(0, 3).map((item, index) => (
                    <li key={index} className="flex items-center space-x-1">
                      <CheckCircle className="w-3 h-3 text-green-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                  {service.includes.length > 3 && (
                    <li className="text-orange-600">+{service.includes.length - 3} more items</li>
                  )}
                </ul>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Please Arrange:</h4>
                <ul className="text-xs text-gray-600 space-y-1">
                  {service.requirements.slice(0, 3).map((item, index) => (
                    <li key={index} className="flex items-center space-x-1">
                      <div className="w-3 h-3 border border-orange-500 rounded-full"></div>
                      <span>{item}</span>
                    </li>
                  ))}
                  {service.requirements.length > 3 && (
                    <li className="text-orange-600">+{service.requirements.length - 3} more items</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      {displayCount < filteredServices.length && (
        <div className="text-center">
          <button
            onClick={loadMore}
            className="bg-white border-2 border-orange-500 text-orange-600 px-8 py-3 rounded-xl font-medium hover:bg-orange-50 transition-colors"
          >
            Load More Services ({filteredServices.length - displayCount} remaining)
          </button>
        </div>
      )}

      {/* No Results */}
      {filteredServices.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No services found</h3>
          <p className="text-gray-600 mb-4">Try adjusting your search or filter criteria</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
            }}
            className="bg-orange-500 text-white px-6 py-2 rounded-xl font-medium hover:bg-orange-600 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}