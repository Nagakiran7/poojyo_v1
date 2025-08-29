import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import AdminLayout from './components/Admin/AdminLayout';
import Home from './pages/Home';
import BookPriest from './pages/BookPriest';
import AstrologyConsultation from './pages/AstrologyConsultation';
import Store from './pages/Store';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import TempleBooking from './pages/TempleBooking';
import AdminLogin from './pages/Admin/Login';
import AdminDashboard from './pages/Admin/Dashboard';
import TempleDashboard from './pages/Admin/TempleDashboard';
import TempleManagement from './pages/Admin/TempleManagement';
import StoreManagement from './pages/Admin/StoreManagement';
import BookingsList from './pages/Admin/BookingsList';
import PriestManagement from './pages/Admin/PriestManagement';
import PoojaServicesManagement from './pages/Admin/PoojaServicesManagement';
import UserManagement from './pages/Admin/UserManagement';
import AIConfiguration from './pages/Admin/AIConfiguration';
import TermsAndConditions from './pages/TermsAndConditions';
import RefundPolicy from './pages/RefundPolicy';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ReturnPolicy from './pages/ReturnPolicy';
import ShippingPolicy from './pages/ShippingPolicy';
import PaymentSuccess from './pages/PaymentSuccess';

function App() {
  return (
    <Router>
      <Routes>
        {/* Admin Login (without admin layout) */}
        <Route path="/admin/login" element={<AdminLogin />} />
        
        {/* Admin Routes (with admin layout) */}
        <Route path="/admin/*" element={
          <AdminLayout>
            <Routes>
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="temple-dashboard" element={<TempleDashboard />} />
              <Route path="bookings" element={<BookingsList />} />
              <Route path="users" element={<UserManagement />} />
              <Route path="priests" element={<PriestManagement />} />
              <Route path="services" element={<PoojaServicesManagement />} />
              <Route path="temples" element={<TempleManagement />} />
              <Route path="store" element={<StoreManagement />} />
              <Route path="ai-config" element={<AIConfiguration />} />
              <Route path="" element={<AdminDashboard />} />
            </Routes>
          </AdminLayout>
        } />
        
        {/* Main App Routes (with layout) */}
        <Route path="/*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/book/priest" element={<BookPriest />} />
              <Route path="/consult/astrology" element={<AstrologyConsultation />} />
              <Route path="/store" element={<Store />} />
              <Route path="/temples" element={<TempleBooking />} />
              <Route path="/user/orders" element={<Orders />} />
              <Route path="/user/profile" element={<Profile />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/return-policy" element={<ReturnPolicy />} />
              <Route path="/shipping-policy" element={<ShippingPolicy />} />
              <Route path="/payment/success" element={<PaymentSuccess />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;