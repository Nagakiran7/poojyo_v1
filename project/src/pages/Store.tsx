import { useState } from 'react';
import { Plus, Minus, Search, Filter } from 'lucide-react';
import PaymentModal from '../components/PaymentModal';
import { storeManagement, StoreProduct } from '../lib/store-management';
import { createPaymentRequest } from '../utils/payment-helpers';

export default function Store() {
  const [cart, setCart] = useState<{[key: string]: number}>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [storeItems, setStoreItems] = useState<StoreProduct[]>([]);
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    phone: '',
    email: '',
    address: ''
  });

  // Load products from store management
  useState(() => {
    const loadProducts = () => {
      const products = storeManagement.getActiveProducts();
      setStoreItems(products);
    };
    
    loadProducts();
    const unsubscribe = storeManagement.subscribe(loadProducts);
    return unsubscribe;
  });

  // Get unique categories from products
  const categories = ['All', ...Array.from(new Set(storeItems.map(item => item.category)))];

  const filteredItems = storeItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (itemId: string) => {
    setCart(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const newCart = {...prev};
      if (newCart[itemId] && newCart[itemId] > 1) {
        newCart[itemId]--;
      } else {
        delete newCart[itemId];
      }
      return newCart;
    });
  };

  const getCartTotal = () => {
    return Object.entries(cart).reduce((total, [itemId, quantity]) => {
      const item = storeItems.find(p => p.id === itemId);
      return total + (item ? item.price * quantity : 0);
    }, 0);
  };

  const getCartItemCount = () => {
    return Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  };

  const getCartItems = () => {
    return Object.entries(cart).map(([itemId, quantity]) => {
      const item = storeItems.find(p => p.id === itemId);
      return item ? { ...item, quantity, total: item.price * quantity } : null;
    }).filter(Boolean);
  };

  const handleProceedToCheckout = () => {
    if (getCartItemCount() === 0) {
      alert('Your cart is empty');
      return;
    }
    setShowCart(true);
  };

  const handlePlaceOrder = () => {
    if (!customerDetails.name || !customerDetails.phone || !customerDetails.address) {
      alert('Please fill all required fields');
      return;
    }
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = (transactionId: string) => {
    console.log('Store order payment successful:', transactionId);
    
    const cartItems = getCartItems();
    const subtotal = getCartTotal();
    const shipping = subtotal > 500 ? 0 : 50;
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + shipping + tax;

    const order = storeManagement.addOrder({
      customerId: `customer-${Date.now()}`,
      customerName: customerDetails.name,
      customerPhone: customerDetails.phone,
      customerEmail: customerDetails.email,
      shippingAddress: customerDetails.address,
      items: cartItems.map(item => ({
        productId: item!.id,
        productName: item!.name,
        quantity: item!.quantity,
        price: item!.price,
        total: item!.total
      })),
      subtotal,
      shipping,
      tax,
      total,
      paymentMethod: transactionId === 'COD_ORDER' ? 'cod' : 'phonepe',
      paymentStatus: transactionId === 'COD_ORDER' ? 'pending' : 'paid',
      orderStatus: 'pending'
    });

    // Update payment status if it's a PhonePe transaction
    if (transactionId !== 'COD_ORDER') {
      storeManagement.updateOrder(order.id, { 
        paymentStatus: 'paid'
      });
    }

    alert(`Order placed successfully! 
    
Order ID: ${order.id}
Total Amount: ₹${total.toLocaleString()}
Payment: ${transactionId === 'COD_ORDER' ? 'Cash on Delivery' : 'Paid Online'}

Your order will be processed and shipped within 2-3 business days. You will receive updates on ${customerDetails.phone}.`);

    // Clear cart and forms
    setCart({});
    setShowCart(false);
    setShowPaymentModal(false);
    setCustomerDetails({ name: '', phone: '', email: '', address: '' });
  };

  const handlePaymentFailure = (error: string) => {
    console.error('Store order payment failed:', error);
    setShowPaymentModal(false);
    alert(`Payment failed: ${error}. Please try again.`);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Spiritual Store</h1>
        <p className="text-gray-600">Sacred items, puja materials, and spiritual accessories</p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search for spiritual items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">
            {filteredItems.length} items found
          </span>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-xl hover:bg-orange-200 transition-colors"
          >
            <Filter className="w-4 h-4" />
            <span>Categories</span>
          </button>
        </div>

        {showFilters && (
          <div className="border-t pt-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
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

      {/* Cart Summary */}
      {getCartItemCount() > 0 && (
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-4">
          <div className="flex justify-between items-center">
            <div>
              <span className="font-semibold text-yellow-800">
                {getCartItemCount()} items in cart
              </span>
              <p className="text-sm text-yellow-700">Total: ₹{getCartTotal().toLocaleString()}</p>
            </div>
            <button 
              onClick={() => setShowCart(true)}
              className="bg-yellow-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-yellow-700 transition-colors"
            >
              View Cart
            </button>
          </div>
        </div>
      )}

      {/* Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">{item.images[0] || '📦'}</div>
                <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full mb-2">
                  {item.category}
                </span>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.name}</h3>
                <p className="text-xs text-gray-500 mb-2">{item.description}</p>
                
                <div className="flex items-center justify-center space-x-1 mb-2">
                  <span className="text-yellow-400">⭐</span>
                  <span className="text-sm text-gray-600">4.8</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-xl font-bold text-orange-600">₹{item.price.toLocaleString()}</span>
                  {item.originalPrice && item.originalPrice > item.price && (
                    <span className="text-sm text-gray-500 line-through ml-2">₹{item.originalPrice}</span>
                  )}
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  item.inStock 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {item.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
              
              <div className="flex justify-center">
                {cart[item.id] ? (
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="w-8 h-8 bg-gray-200 text-gray-700 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-semibold">{cart[item.id]}</span>
                    <button
                      onClick={() => addToCart(item.id)}
                      className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center hover:bg-orange-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => addToCart(item.id)}
                    disabled={!item.inStock}
                    className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-xl text-sm font-semibold hover:shadow-lg transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No items found</h3>
          <p className="text-gray-600 mb-4">Try adjusting your search or category filter</p>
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

      {/* Checkout Button */}
      {getCartItemCount() > 0 && (
        <div className="fixed bottom-20 left-4 right-4 z-30">
          <button 
            onClick={handleProceedToCheckout}
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95"
          >
            Proceed to Checkout - ₹{getCartTotal().toLocaleString()}
          </button>
        </div>
      )}

      {/* Store Features */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Why Shop With Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3">
            <span className="text-2xl">✅</span>
            <div>
              <h3 className="font-medium text-gray-900">Authentic Products</h3>
              <p className="text-sm text-gray-600">All items are genuine and blessed</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🚚</span>
            <div>
              <h3 className="font-medium text-gray-900">Safe Delivery</h3>
              <p className="text-sm text-gray-600">Careful packaging and timely delivery</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">🔒</span>
            <div>
              <h3 className="font-medium text-gray-900">Secure Payment</h3>
              <p className="text-sm text-gray-600">Multiple payment options available</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-2xl">📞</span>
            <div>
              <h3 className="font-medium text-gray-900">Expert Support</h3>
              <p className="text-sm text-gray-600">Guidance on product selection</p>
            </div>
          </div>
        </div>
      </div>

      {/* Cart Modal */}
      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Shopping Cart</h2>
              <button
                onClick={() => setShowCart(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Cart Items */}
              <div className="space-y-4">
                {getCartItems().map((item) => (
                  <div key={item!.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-xl">
                    <div className="text-3xl">{item!.images[0] || '📦'}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{item!.name}</h3>
                      <p className="text-sm text-gray-600">{item!.description}</p>
                      <p className="text-sm font-medium text-orange-600">₹{item!.price.toLocaleString()} each</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => removeFromCart(item!.id)}
                        className="w-8 h-8 bg-gray-200 text-gray-700 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-semibold w-8 text-center">{item!.quantity}</span>
                      <button
                        onClick={() => addToCart(item!.id)}
                        className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center hover:bg-orange-700 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">₹{item!.total.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 mb-3">Order Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal ({getCartItemCount()} items):</span>
                    <span>₹{getCartTotal().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping:</span>
                    <span>{getCartTotal() > 500 ? 'FREE' : '₹50'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax (5%):</span>
                    <span>₹{Math.round(getCartTotal() * 0.05).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg pt-2 border-t">
                    <span>Total:</span>
                    <span className="text-orange-600">
                      ₹{(getCartTotal() + (getCartTotal() > 500 ? 0 : 50) + Math.round(getCartTotal() * 0.05)).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Customer Details Form */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Delivery Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Full Name *"
                    value={customerDetails.name}
                    onChange={(e) => setCustomerDetails({...customerDetails, name: e.target.value})}
                    className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number *"
                    value={customerDetails.phone}
                    onChange={(e) => setCustomerDetails({...customerDetails, phone: e.target.value})}
                    className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                    required
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  value={customerDetails.email}
                  onChange={(e) => setCustomerDetails({...customerDetails, email: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <textarea
                  placeholder="Complete Delivery Address *"
                  value={customerDetails.address}
                  onChange={(e) => setCustomerDetails({...customerDetails, address: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  rows={3}
                  required
                />
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowCart(false)}
                  className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
                >
                  Continue Shopping
                </button>
                <button
                  onClick={handlePlaceOrder}
                  className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                >
                  Place Order
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        amount={getCartTotal() + (getCartTotal() > 500 ? 0 : 50) + Math.round(getCartTotal() * 0.05)}
        orderId={`SO${Date.now()}`}
        customerName={customerDetails.name}
        customerPhone={customerDetails.phone}
        customerEmail={customerDetails.email}
        onPaymentSuccess={handlePaymentSuccess}
        onPaymentFailure={handlePaymentFailure}
      />
    </div>
  );
}