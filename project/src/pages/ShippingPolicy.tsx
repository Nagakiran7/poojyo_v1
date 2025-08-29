import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ShippingPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8">
          <div className="flex items-center space-x-4 mb-8">
            <Link
              to="/"
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">Shipping Policy</h1>
          </div>

          <div className="prose prose-gray max-w-none space-y-6">
            <div className="text-sm text-gray-600 mb-8">
              <p><strong>Effective Date:</strong> January 1, 2024</p>
              <p><strong>Last Updated:</strong> January 1, 2024</p>
            </div>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Shipping Coverage</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>We currently ship to all locations within India. International shipping is not available at this time.</p>
                <p><strong>Serviceable Areas:</strong></p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>All major cities and towns across India</li>
                  <li>Remote areas subject to courier serviceability</li>
                  <li>Pin code verification available during checkout</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Shipping Methods and Timeframes</h2>
              <div className="text-gray-700 leading-relaxed space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Standard Delivery</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li><strong>Metro Cities:</strong> 2-4 business days</li>
                    <li><strong>Tier 2 Cities:</strong> 3-5 business days</li>
                    <li><strong>Remote Areas:</strong> 5-7 business days</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Express Delivery</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li><strong>Metro Cities:</strong> 1-2 business days</li>
                    <li><strong>Major Cities:</strong> 2-3 business days</li>
                    <li><strong>Additional charges apply</strong></li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Shipping Charges</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <div className="bg-green-50 rounded-xl p-4">
                  <h3 className="font-semibold text-green-800 mb-2">Free Shipping</h3>
                  <p className="text-green-700">Orders above ₹500 qualify for free standard shipping across India</p>
                </div>
                
                <p><strong>Standard Shipping Charges:</strong></p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Orders below ₹500: ₹50 shipping charge</li>
                  <li>Express delivery: Additional ₹100-200 based on location</li>
                  <li>Remote areas: Additional ₹50 handling charge</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Order Processing Time</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p><strong>Processing Schedule:</strong></p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Orders placed before 2 PM: Same day processing</li>
                  <li>Orders placed after 2 PM: Next business day processing</li>
                  <li>Weekend orders: Processed on next Monday</li>
                  <li>Festival periods: May take 1-2 additional days</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Special Handling for Spiritual Products</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>Our spiritual products receive special care during shipping:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Blessed Items:</strong> Handled with reverence and care</li>
                  <li><strong>Fragile Products:</strong> Extra protective packaging</li>
                  <li><strong>Gemstones:</strong> Secure packaging with authentication</li>
                  <li><strong>Prasad Items:</strong> Temperature-controlled shipping when needed</li>
                  <li><strong>Yantras:</strong> Protected from damage and contamination</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Order Tracking</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>Track your spiritual products every step of the way:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>SMS and email notifications for order updates</li>
                  <li>Tracking number provided once shipped</li>
                  <li>Real-time tracking through courier partner</li>
                  <li>Delivery confirmation with recipient details</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Delivery Guidelines</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p><strong>Delivery Requirements:</strong></p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Valid address with pin code required</li>
                  <li>Contact person must be available during delivery hours</li>
                  <li>ID verification may be required for high-value items</li>
                  <li>Delivery attempts: Up to 3 attempts before return</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Packaging Standards</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>We ensure your spiritual products are packaged with care:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Eco-friendly packaging materials</li>
                  <li>Tamper-proof sealing for authenticity</li>
                  <li>Cushioned protection for fragile items</li>
                  <li>Moisture protection for sensitive products</li>
                  <li>Branded packaging for premium experience</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Shipping Restrictions</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>Certain items may have shipping restrictions:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Liquid items (oils, perfumes) - Special handling required</li>
                  <li>Large yantras - May require special courier arrangements</li>
                  <li>Perishable prasad - Express delivery recommended</li>
                  <li>High-value gemstones - Insured shipping mandatory</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Failed Delivery</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>In case of delivery failure:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Customer will be contacted for redelivery arrangement</li>
                  <li>Package held at local courier facility for 7 days</li>
                  <li>Return shipping charges may apply for customer-caused failures</li>
                  <li>Refund processed if redelivery not possible</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Contact for Shipping Issues</h2>
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="font-semibold text-blue-800 mb-3">Shipping Support</h3>
                <div className="space-y-2 text-blue-700">
                  <p><strong>Email:</strong> poojyo.app@gmail.com</p>
                  <p><strong>Phone:</strong> +918660162860</p>
                  <p><strong>Business Hours:</strong> Monday to Saturday, 9 AM to 6 PM IST</p>
                  <p><strong>Response Time:</strong> Within 24 hours</p>
                </div>
              </div>
            </section>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-600 text-center">
                We are committed to delivering your spiritual products safely and on time. Our shipping practices respect the sacred nature of the items we handle.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}