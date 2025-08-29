import { useState, useEffect } from 'react';
import { X, User, Mail, Phone } from 'lucide-react';
import { TempleAdmin, TempleAdminPermissions } from '../../types/admin';
import { Temple } from '../../types/temple';

interface TempleAdminFormProps {
  templeAdmin?: TempleAdmin | null;
  temple: Temple;
  onClose: () => void;
  onSave: (admin: Omit<TempleAdmin, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

export default function TempleAdminForm({ templeAdmin, temple, onClose, onSave }: TempleAdminFormProps) {
  const [formData, setFormData] = useState({
    templeId: temple.id,
    adminId: '',
    adminName: '',
    adminEmail: '',
    adminPhone: '',
    username: '',
    password: '',
    permissions: {
      manageServices: true,
      manageBookings: true,
      viewReports: true,
      manageTimings: false
    } as TempleAdminPermissions,
    isActive: true
  });

  useEffect(() => {
    if (templeAdmin) {
      setFormData({
        templeId: templeAdmin.templeId,
        adminId: templeAdmin.adminId,
        adminName: templeAdmin.adminName,
        adminEmail: templeAdmin.adminEmail,
        adminPhone: templeAdmin.adminPhone,
        username: templeAdmin.username,
        password: templeAdmin.password,
        permissions: templeAdmin.permissions,
        isActive: templeAdmin.isActive
      });
    }
  }, [templeAdmin]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      adminId: formData.adminId || `admin-${Date.now()}`
    });
  };

  const handlePermissionChange = (permission: keyof TempleAdminPermissions, value: boolean) => {
    setFormData(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [permission]: value
      }
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            {templeAdmin ? 'Edit Temple Admin' : 'Add Temple Admin'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Temple Info */}
          <div className="bg-orange-50 rounded-xl p-4">
            <h3 className="font-semibold text-orange-800 mb-2">Temple Information</h3>
            <div className="text-sm text-orange-700">
              <div><strong>Temple:</strong> {temple.name}</div>
              <div><strong>Location:</strong> {temple.address}</div>
            </div>
          </div>

          {/* Admin Details */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Admin Details</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Admin Name *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={formData.adminName}
                  onChange={(e) => setFormData({ ...formData, adminName: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Enter admin's full name"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  value={formData.adminEmail}
                  onChange={(e) => setFormData({ ...formData, adminEmail: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Enter email address"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number *
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="tel"
                  value={formData.adminPhone}
                  onChange={(e) => setFormData({ ...formData, adminPhone: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Enter phone number"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username *
                </label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Login username"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password *
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Login password"
                  required
                />
              </div>
            </div>
          </div>

          {/* Permissions */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Admin Permissions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="manageServices"
                  checked={formData.permissions.manageServices}
                  onChange={(e) => handlePermissionChange('manageServices', e.target.checked)}
                  className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                />
                <label htmlFor="manageServices" className="ml-2 text-sm text-gray-700">
                  Manage Temple Services
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="manageBookings"
                  checked={formData.permissions.manageBookings}
                  onChange={(e) => handlePermissionChange('manageBookings', e.target.checked)}
                  className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                />
                <label htmlFor="manageBookings" className="ml-2 text-sm text-gray-700">
                  Manage Bookings
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="viewReports"
                  checked={formData.permissions.viewReports}
                  onChange={(e) => handlePermissionChange('viewReports', e.target.checked)}
                  className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                />
                <label htmlFor="viewReports" className="ml-2 text-sm text-gray-700">
                  View Reports & Analytics
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="manageTimings"
                  checked={formData.permissions.manageTimings}
                  onChange={(e) => handlePermissionChange('manageTimings', e.target.checked)}
                  className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                />
                <label htmlFor="manageTimings" className="ml-2 text-sm text-gray-700">
                  Manage Temple Timings
                </label>
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="isActive"
              checked={formData.isActive}
              onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
              className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
            />
            <label htmlFor="isActive" className="ml-2 text-sm text-gray-700">
              Admin is active and can access temple management
            </label>
          </div>

          <div className="flex space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
            >
              {templeAdmin ? 'Update Admin' : 'Add Admin'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}