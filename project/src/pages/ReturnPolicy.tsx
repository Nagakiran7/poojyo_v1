import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ReturnPolicy() {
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
            <h1 className="text-3xl font-bold text-gray-900">Return Policy</h1>
          </div>

          <div className="prose prose-gray max-w-none space-y-6">
            <div className="text-sm text-gray-600 mb-8">
              <p><strong>Effective Date:</strong> January 1, 2024</p>
              <p><strong>Last Updated:</strong> January 1, 2024</p>
            </div>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Return Eligibility</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>Products can be returned under the following conditions:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Defective Products:</strong> Items that are damaged, broken, or malfunctioning upon delivery</li>
                  <li><strong>Wrong Products:</strong> If you receive a different product than what you ordered</li>
                  <li><strong>Quality Issues:</strong> Products significantly different from description or images</li>
                  <li><strong>Timely Request:</strong> Return request made within 7 days of delivery</li>
                  <li><strong>Original Condition:</strong> Product must be in original, unused condition with all packaging</li>
                  <li><strong>Authenticity Issues:</strong> If product authenticity is questionable</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Non-Returnable Items</h2>
              <div className="text-gray-700 leading-relaxed">
                <p>The following items cannot be returned due to their sacred nature or hygiene reasons:</p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li><strong>Blessed/Consecrated Items:</strong> Products that have been blessed, energized, or consecrated</li>
                  <li><strong>Perishable Prasad:</strong> Food items, sweets, and perishable prasad</li>
                  <li><strong>Personalized Products:</strong> Customized, engraved, or specially made items</li>
                  <li><strong>Intimate Spiritual Items:</strong> Products for personal spiritual practice that cannot be resold</li>
                  <li><strong>Digital Services:</strong> Astrology reports, kundli readings, and digital consultations</li>
                  <li><strong>Used Gemstones:</strong> Gemstones that have been worn or used for spiritual purposes</li>
                  <li><strong>Opened Sealed Items:</strong> Products with broken seals or tamper-evident packaging</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Return Process</h2>
              <div className="text-gray-700 leading-relaxed space-y-4">
                <div className="bg-orange-50 rounded-xl p-4">
                  <h3 className="text-lg font-semibold text-orange-800 mb-2">Step 1: Contact Us</h3>
                  <ul className="list-disc pl-6 space-y-1 text-orange-700">
                    <li>Email us at poojyo.app@gmail.com with your concern</li>
                    <li>Provide order number and detailed reason for return</li>
                    <li>Include clear photos if product is damaged or defective</li>
                    <li>Describe the issue and expected resolution</li>
                  </ul>
                </div>

                <div className="bg-blue-50 rounded-xl p-4">
                  <h3 className="text-lg font-semibold text-blue-800 mb-2">Step 2: Return Authorization</h3>
                  <ul className="list-disc pl-6 space-y-1 text-blue-700">
                    <li>Our team will review your request within 24-48 hours</li>
                    <li>If approved, you'll receive detailed return instructions</li>
                    <li>Return shipping label will be provided for eligible returns</li>
                    <li>Return authorization number will be assigned</li>
                  </ul>
                </div>

                <div className="bg-green-50 rounded-xl p-4">
                  <h3 className="text-lg font-semibold text-green-800 mb-2">Step 3: Package and Ship</h3>
                  <ul className="list-disc pl-6 space-y-1 text-green-700">
                    <li>Pack the product securely in original packaging</li>
                    <li>Include all accessories, documentation, and free gifts</li>
                    <li>Use the provided return shipping label</li>
                    <li>Drop off at designated courier location or schedule pickup</li>
                  </ul>
                </div>

                <div className="bg-purple-50 rounded-xl p-4">
                  <h3 className="text-lg font-semibold text-purple-800 mb-2">Step 4: Processing and Refund</h3>
                  <ul className="list-disc pl-6 space-y-1 text-purple-700">
                    <li>We'll inspect the returned product upon receipt</li>
                    <li>Refund will be processed within 5-7 business days after inspection</li>
                    <li>You'll receive email confirmation once refund is processed</li>
                    <li>Bank processing may take additional 3-5 business days</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Return Shipping</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p><strong>Our Responsibility:</strong> We provide prepaid return shipping labels for:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Defective or damaged products</li>
                  <li>Wrong products delivered</li>
                  <li>Quality issues not meeting description</li>
                </ul>
                
                <p><strong>Customer Responsibility:</strong> Customer bears return shipping cost for:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Change of mind returns (where applicable)</li>
                  <li>Returns due to customer error in ordering</li>
                  <li>Returns after the 7-day return window</li>
                </ul>
                
                <p><strong>Packaging Requirements:</strong> Products must be returned in original packaging to prevent damage during transit and ensure proper inspection.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Quality Inspection Process</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>Upon receiving returned products, we conduct thorough inspection:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Condition Assessment:</strong> Check for damage, wear, or misuse</li>
                  <li><strong>Completeness Verification:</strong> Ensure all components and accessories are included</li>
                  <li><strong>Authenticity Check:</strong> Verify the product matches our records</li>
                  <li><strong>Resale Eligibility:</strong> Determine if product can be resold to other customers</li>
                  <li><strong>Documentation:</strong> Detailed inspection report for transparency</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Exchanges</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>We offer exchanges for:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Defective products with identical replacement</li>
                  <li>Wrong size or specification (where applicable)</li>
                  <li>Different variant of the same product</li>
                </ul>
                <p>Exchanges are subject to availability. If the desired product is unavailable, a full refund will be provided instead.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Special Considerations for Spiritual Products</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>Given the sacred nature of our products, special considerations apply:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Blessed Items:</strong> Items blessed by priests or temples may have different return policies</li>
                  <li><strong>Gemstones:</strong> Require special handling, authentication, and may need certification</li>
                  <li><strong>Rudraksha Beads:</strong> Inspected for authenticity and natural properties</li>
                  <li><strong>Yantras:</strong> Sacred geometric designs require careful handling and verification</li>
                  <li><strong>Puja Materials:</strong> Must be unused and in original sealed packaging</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Damaged Product Protocol</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>If you receive a damaged product:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Immediate Reporting:</strong> Report damage within 24 hours of delivery</li>
                  <li><strong>Photo Documentation:</strong> Provide clear photos of the damage and packaging</li>
                  <li><strong>Preservation:</strong> Do not use, repair, or alter the damaged product</li>
                  <li><strong>Quick Resolution:</strong> We'll arrange immediate replacement or full refund</li>
                  <li><strong>Investigation:</strong> We may investigate with courier partner to prevent future issues</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Return Status and Updates</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>Stay informed about your return:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Email confirmation when return is initiated</li>
                  <li>Tracking information for return shipment</li>
                  <li>Notification when product is received and inspected</li>
                  <li>Refund confirmation with transaction details</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Contact for Returns</h2>
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="font-semibold text-green-800 mb-3">Need to Return Something?</h3>
                <div className="space-y-2 text-green-700">
                  <p><strong>Email:</strong> poojyo.app@gmail.com</p>
                  <p><strong>Phone:</strong> +918660162860</p>
                  <p><strong>Business Hours:</strong> Monday to Saturday, 9 AM to 6 PM IST</p>
                  <p><strong>Response Time:</strong> Within 24-48 hours</p>
                  <p><strong>Return Address:</strong> Will be provided with return authorization</p>
                </div>
              </div>
            </section>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-600 text-center">
                Our return policy balances customer satisfaction with respect for the sacred nature of spiritual products. We're here to help ensure your spiritual journey is supported with authentic, quality products.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}