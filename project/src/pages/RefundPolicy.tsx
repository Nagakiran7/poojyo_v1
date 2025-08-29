import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RefundPolicy() {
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
            <h1 className="text-3xl font-bold text-gray-900">Refund Policy</h1>
          </div>

          <div className="prose prose-gray max-w-none space-y-6">
            <div className="text-sm text-gray-600 mb-8">
              <p><strong>Effective Date:</strong> January 1, 2024</p>
              <p><strong>Last Updated:</strong> January 1, 2024</p>
            </div>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Refund Eligibility</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>Refunds are available under the following conditions:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Service cancellation by Poojyo or service provider due to unforeseen circumstances</li>
                  <li>Cancellation by customer at least 24 hours before scheduled service</li>
                  <li>Defective, damaged, or incorrect products delivered from our spiritual store</li>
                  <li>Non-delivery of products within the promised timeframe</li>
                  <li>Significant deviation from agreed service specifications</li>
                  <li>Technical issues preventing completion of digital services</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Refund Process</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p><strong>How to Request a Refund:</strong></p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Contact our customer support at poojyo.app@gmail.com</li>
                  <li>Provide booking/order ID and detailed reason for refund</li>
                  <li>Submit request within 7 days of service completion or product delivery</li>
                  <li>Include supporting documentation or photos if applicable</li>
                </ul>
                
                <p><strong>Processing Timeline:</strong></p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Refund requests are reviewed and processed within 5-7 business days</li>
                  <li>Approved refunds are credited within 7-14 business days</li>
                  <li>Refund will be processed using the same payment method as the original transaction</li>
                  <li>Bank processing times may vary for different payment methods</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Service-Specific Refund Terms</h2>
              
              <div className="space-y-6">
                <div className="bg-orange-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-orange-800 mb-3">Priest Booking Services</h3>
                  <ul className="list-disc pl-6 space-y-1 text-orange-700">
                    <li><strong>Full refund:</strong> Cancellations 24+ hours before scheduled service</li>
                    <li><strong>50% refund:</strong> Cancellations 12-24 hours before service</li>
                    <li><strong>No refund:</strong> Cancellations less than 12 hours before service</li>
                    <li><strong>Full refund:</strong> If priest fails to show up or service cannot be completed</li>
                    <li><strong>Partial refund:</strong> If service is significantly different from what was booked</li>
                  </ul>
                </div>

                <div className="bg-purple-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-purple-800 mb-3">Temple Booking Services</h3>
                  <ul className="list-disc pl-6 space-y-1 text-purple-700">
                    <li>Refund policies may vary by temple and service type</li>
                    <li>Generally, 24-hour advance notice required for cancellations</li>
                    <li>Special occasion and festival bookings may have different terms</li>
                    <li>Full refund if temple is unable to provide the booked service</li>
                  </ul>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-green-800 mb-3">Spiritual Store Products</h3>
                  <ul className="list-disc pl-6 space-y-1 text-green-700">
                    <li><strong>Full refund:</strong> Defective, damaged, or incorrect products</li>
                    <li><strong>Return period:</strong> 7 days from delivery for eligible items</li>
                    <li><strong>Condition requirement:</strong> Products must be in original, unused condition</li>
                    <li><strong>Exceptions:</strong> Certain blessed or personalized items may not be returnable</li>
                  </ul>
                </div>

                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-blue-800 mb-3">Astrology Consultations</h3>
                  <ul className="list-disc pl-6 space-y-1 text-blue-700">
                    <li><strong>Full refund:</strong> If consultation session doesn't take place due to technical issues</li>
                    <li><strong>No refund:</strong> Once consultation is completed successfully</li>
                    <li><strong>Partial refund:</strong> If consultation is significantly shorter than promised duration</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Non-Refundable Items and Services</h2>
              <div className="text-gray-700 leading-relaxed">
                <p>The following are generally non-refundable:</p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li>Completed spiritual services and consultations</li>
                  <li>Customized or personalized products (engraved items, custom yantras)</li>
                  <li>Digital products and downloadable content</li>
                  <li>Services cancelled less than 12 hours in advance</li>
                  <li>Products damaged due to customer misuse or negligence</li>
                  <li>Perishable prasad items (unless delivered in damaged condition)</li>
                  <li>Blessed or consecrated items that have been used</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Refund Calculation</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p><strong>Full Refund:</strong> 100% of amount paid (processing fees may be deducted)</p>
                <p><strong>Partial Refund:</strong> Percentage based on timing of cancellation and circumstances</p>
                <p><strong>Processing Fees:</strong> Payment gateway charges (typically 2-3%) may be deducted from refunds</p>
                <p><strong>Return Shipping:</strong> Customer bears return shipping cost unless product was defective</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Dispute Resolution</h2>
              <p className="text-gray-700 leading-relaxed">
                If you're not satisfied with our refund decision, you may escalate the matter to our senior management team within 15 days. We are committed to fair and prompt resolution of all disputes through good faith negotiations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Contact for Refunds</h2>
              <div className="bg-orange-50 rounded-xl p-6">
                <h3 className="font-semibold text-orange-800 mb-3">Refund Support</h3>
                <div className="space-y-2 text-orange-700">
                  <p><strong>Email:</strong> poojyo.app@gmail.com</p>
                  <p><strong>Phone:</strong> +918660162860</p>
                  <p><strong>Business Hours:</strong> Monday to Saturday, 9 AM to 6 PM IST</p>
                  <p><strong>Response Time:</strong> Within 24-48 hours</p>
                </div>
              </div>
            </section>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-600 text-center">
                This refund policy is designed to ensure fair treatment for all parties while maintaining the sanctity and authenticity of spiritual services.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}