import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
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
            <h1 className="text-3xl font-bold text-gray-900">Privacy Policy</h1>
          </div>

          <div className="prose prose-gray max-w-none space-y-6">
            <div className="text-sm text-gray-600 mb-8">
              <p><strong>Effective Date:</strong> January 1, 2024</p>
              <p><strong>Last Updated:</strong> January 1, 2024</p>
            </div>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Information We Collect</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>We collect information to provide better spiritual services and user experience:</p>
                
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-xl p-4">
                    <h3 className="text-lg font-semibold text-blue-800 mb-2">Personal Information</h3>
                    <ul className="list-disc pl-6 space-y-1 text-blue-700">
                      <li>Name, email address, phone number</li>
                      <li>Address and location data for service delivery</li>
                      <li>Birth details for astrology services (date, time, place)</li>
                      <li>Payment information and transaction history</li>
                      <li>Profile preferences and spiritual interests</li>
                    </ul>
                  </div>

                  <div className="bg-purple-50 rounded-xl p-4">
                    <h3 className="text-lg font-semibold text-purple-800 mb-2">Usage Information</h3>
                    <ul className="list-disc pl-6 space-y-1 text-purple-700">
                      <li>App usage patterns and feature preferences</li>
                      <li>Device information, IP address, and browser type</li>
                      <li>Voice recordings for AI assistant (with explicit consent)</li>
                      <li>Service booking history and feedback</li>
                      <li>Search queries and interaction data</li>
                    </ul>
                  </div>

                  <div className="bg-green-50 rounded-xl p-4">
                    <h3 className="text-lg font-semibold text-green-800 mb-2">Location Information</h3>
                    <ul className="list-disc pl-6 space-y-1 text-green-700">
                      <li>GPS location for nearby temple and priest recommendations</li>
                      <li>Address information for service delivery</li>
                      <li>Location preferences and saved addresses</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. How We Use Your Information</h2>
              <div className="text-gray-700 leading-relaxed">
                <p>Your information is used to:</p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li><strong>Service Delivery:</strong> Provide and improve our spiritual services</li>
                  <li><strong>Booking Management:</strong> Process bookings, payments, and confirmations</li>
                  <li><strong>Personalization:</strong> Generate personalized astrology reports and recommendations</li>
                  <li><strong>Communication:</strong> Send service updates, confirmations, and important notifications</li>
                  <li><strong>Enhancement:</strong> Improve user experience and app functionality</li>
                  <li><strong>Compliance:</strong> Meet legal and regulatory requirements</li>
                  <li><strong>Security:</strong> Protect against fraud and unauthorized access</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Information Sharing and Disclosure</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>We may share your information with:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Service Providers:</strong> Priests, temples, and astrologers for service delivery</li>
                  <li><strong>Payment Processors:</strong> Secure payment processing and transaction management</li>
                  <li><strong>Delivery Partners:</strong> For product shipping and delivery</li>
                  <li><strong>Legal Authorities:</strong> When required by law or to protect our rights</li>
                  <li><strong>Business Partners:</strong> Only with your explicit consent for specific services</li>
                </ul>
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 mt-4">
                  <p className="font-semibold text-red-800">We never sell your personal information to third parties for marketing purposes.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Data Security Measures</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>We implement comprehensive security measures to protect your data:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Encryption:</strong> All sensitive data encrypted in transit and at rest</li>
                  <li><strong>Access Controls:</strong> Strict authentication and authorization protocols</li>
                  <li><strong>Regular Audits:</strong> Periodic security assessments and updates</li>
                  <li><strong>Secure Payments:</strong> PCI-DSS compliant payment processing</li>
                  <li><strong>Data Backup:</strong> Regular backups with secure storage</li>
                  <li><strong>Staff Training:</strong> Regular privacy and security training for our team</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Your Privacy Rights</h2>
              <div className="text-gray-700 leading-relaxed">
                <p>You have the following rights regarding your personal information:</p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li><strong>Access:</strong> Request access to your personal information we hold</li>
                  <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data</li>
                  <li><strong>Deletion:</strong> Request deletion of your account and associated data</li>
                  <li><strong>Portability:</strong> Request your data in a portable format where technically feasible</li>
                  <li><strong>Opt-out:</strong> Unsubscribe from marketing communications at any time</li>
                  <li><strong>Consent Withdrawal:</strong> Withdraw consent for specific data processing activities</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Cookies and Tracking Technologies</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>We use cookies and similar technologies to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Enhance user experience and remember your preferences</li>
                  <li>Analyze usage patterns and improve our services</li>
                  <li>Provide personalized content and recommendations</li>
                  <li>Ensure security and prevent fraud</li>
                </ul>
                <p>You can manage cookie preferences through your browser settings, though some features may not function properly if cookies are disabled.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Children's Privacy</h2>
              <p className="text-gray-700 leading-relaxed">
                Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If we become aware of such collection, we will take immediate steps to delete the information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Data Retention</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>We retain your information for as long as necessary to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide ongoing services and support</li>
                  <li>Comply with legal obligations</li>
                  <li>Resolve disputes and enforce agreements</li>
                  <li>Improve our services and user experience</li>
                </ul>
                <p>You may request deletion of your account and data at any time, subject to legal retention requirements.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. International Data Transfers</h2>
              <p className="text-gray-700 leading-relaxed">
                If you access our services from outside India, please note that your information may be transferred to and processed in India, where our servers and primary operations are located. We ensure appropriate safeguards are in place for such transfers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Policy Updates</h2>
              <p className="text-gray-700 leading-relaxed">
                We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. Significant changes will be communicated through the app, email, or website notice. Continued use after changes constitutes acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Contact Us</h2>
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="font-semibold text-blue-800 mb-3">Privacy Questions or Concerns?</h3>
                <div className="space-y-2 text-blue-700">
                  <p><strong>Email:</strong> poojyo.app@gmail.com</p>
                  <p><strong>Phone:</strong> +918660162860</p>
                  <p><strong>Address:</strong> RNAV TECHNOLOGIES PRIVATE LIMITED, NO. 09, NANJAPPA BLD, VEVEKANANDA NGR, SUGATTA, Hunasamaranahalli, Bg North, Bangalore- 562157, Karnataka, India</p>
                  <p><strong>Response Time:</strong> Within 48 hours</p>
                </div>
              </div>
            </section>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-600 text-center">
                Your privacy is sacred to us. We are committed to protecting your personal information and being transparent about our data practices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}