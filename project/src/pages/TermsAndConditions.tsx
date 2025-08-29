import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TermsAndConditions() {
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
            <h1 className="text-3xl font-bold text-gray-900">Terms and Conditions</h1>
          </div>

          <div className="prose prose-gray max-w-none space-y-6">
            <div className="text-sm text-gray-600 mb-8">
              <p><strong>Effective Date:</strong> January 1, 2024</p>
              <p><strong>Last Updated:</strong> January 1, 2024</p>
            </div>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Introduction</h2>
              <p className="text-gray-700 leading-relaxed">
                Welcome to Poojyo, operated by RNAV TECHNOLOGIES PRIVATE LIMITED. These Terms and Conditions ("Terms") govern your use of our spiritual services platform, including priest booking, temple services, astrology consultations, and spiritual store. By accessing or using our services, you agree to be bound by these Terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Services Offered</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>Poojyo provides the following services:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Priest Booking Services:</strong> Connect with qualified priests for home ceremonies, pujas, and religious rituals</li>
                  <li><strong>Temple Services:</strong> Book pooja services at verified temples across India</li>
                  <li><strong>Astrology Consultations:</strong> Personalized horoscope readings, kundli analysis, and astrological guidance</li>
                  <li><strong>Spiritual Store:</strong> Authentic spiritual products including rudraksha, gemstones, yantras, and puja materials</li>
                  <li><strong>AI-Powered Assistance:</strong> Voice-enabled spiritual guidance and service recommendations</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. User Responsibilities</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>By using our services, you agree to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide accurate and complete information during registration and booking</li>
                  <li>Respect priests, temple staff, and spiritual practitioners</li>
                  <li>Follow traditional customs and guidelines during ceremonies</li>
                  <li>Make payments as agreed upon booking confirmation</li>
                  <li>Maintain appropriate behavior during spiritual services</li>
                  <li>Not misuse the platform for any illegal or inappropriate activities</li>
                  <li>Respect the intellectual property rights of Poojyo and its partners</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Booking and Service Terms</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p><strong>Booking Confirmation:</strong> All bookings are subject to availability and confirmation from service providers.</p>
                <p><strong>Service Delivery:</strong> Services will be provided as per the agreed schedule and specifications.</p>
                <p><strong>Cancellation Policy:</strong> Cancellations must be made at least 24 hours before the scheduled service. Late cancellations may incur charges as per our refund policy.</p>
                <p><strong>Rescheduling:</strong> Services can be rescheduled subject to availability and may incur additional charges.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Payment Terms</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>Payment terms include:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Advance payment may be required for certain services</li>
                  <li>Cash on delivery available for eligible services and products</li>
                  <li>All prices are inclusive of applicable taxes unless stated otherwise</li>
                  <li>Payment disputes must be raised within 7 days of transaction</li>
                  <li>Refunds will be processed as per our refund policy</li>
                  <li>We accept payments through UPI, cards, net banking, and cash</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Platform Role and Liability</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>Poojyo acts as a technology platform connecting users with spiritual service providers. We facilitate bookings but do not directly provide spiritual services.</p>
                <p><strong>Limitation of Liability:</strong></p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>We are not liable for the quality of services provided by third-party priests or temples</li>
                  <li>Our liability is limited to the amount paid for the specific service</li>
                  <li>We do not guarantee specific outcomes from spiritual services</li>
                  <li>Users engage with service providers at their own discretion</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Intellectual Property</h2>
              <p className="text-gray-700 leading-relaxed">
                All content, trademarks, logos, and intellectual property on the Poojyo platform are owned by RNAV TECHNOLOGIES PRIVATE LIMITED or licensed to us. Users may not reproduce, distribute, modify, or create derivative works without explicit written permission.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Privacy and Data Protection</h2>
              <p className="text-gray-700 leading-relaxed">
                Your privacy is important to us. Please review our Privacy Policy to understand how we collect, use, and protect your personal information. By using our services, you consent to our data practices as outlined in the Privacy Policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Prohibited Activities</h2>
              <div className="text-gray-700 leading-relaxed space-y-3">
                <p>Users are prohibited from:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Using the platform for any illegal or unauthorized purposes</li>
                  <li>Interfering with the platform's security features</li>
                  <li>Posting false, misleading, or inappropriate content</li>
                  <li>Harassing or threatening other users or service providers</li>
                  <li>Attempting to reverse engineer or copy our technology</li>
                  <li>Using automated systems to access our services without permission</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Modifications to Terms</h2>
              <p className="text-gray-700 leading-relaxed">
                We reserve the right to modify these Terms at any time. Users will be notified of significant changes through the app or email. Continued use of our services after changes constitutes acceptance of the modified Terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Governing Law and Jurisdiction</h2>
              <p className="text-gray-700 leading-relaxed">
                These Terms are governed by the laws of India. Any disputes arising from these Terms or use of our services shall be subject to the exclusive jurisdiction of courts in Bangalore, Karnataka, India.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. Contact Information</h2>
              <div className="bg-orange-50 rounded-xl p-6">
                <h3 className="font-semibold text-orange-800 mb-3">Get in Touch</h3>
                <div className="space-y-2 text-orange-700">
                  <p><strong>Company:</strong> RNAV TECHNOLOGIES PRIVATE LIMITED</p>
                  <p><strong>Address:</strong> NO. 09, NANJAPPA BLD, VEVEKANANDA NGR, SUGATTA, Hunasamaranahalli, Bg North, Bangalore- 562157, Karnataka, India</p>
                  <p><strong>Email:</strong> poojyo.app@gmail.com</p>
                  <p><strong>Phone:</strong> +918660162860</p>
                </div>
              </div>
            </section>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-600 text-center">
                By using Poojyo services, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}