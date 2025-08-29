export default function Profile() {
  return (
    <div className="p-6 space-y-6">
      <div className="text-center">
        <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl text-white">👤</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Your Profile</h1>
        <p className="text-gray-600">Manage your account and preferences</p>
      </div>

      <div className="space-y-4">
        {[
          { icon: '👤', title: 'Personal Information', desc: 'Update your details' },
          { icon: '🔔', title: 'Notifications', desc: 'Manage your alerts' },
          { icon: '💳', title: 'Payment Methods', desc: 'Saved cards & wallets' },
          { icon: '📍', title: 'Addresses', desc: 'Delivery locations' },
          { icon: '🛡️', title: 'Privacy & Security', desc: 'Account safety' },
          { icon: '❓', title: 'Help & Support', desc: 'Get assistance' },
          { icon: '⚙️', title: 'Settings', desc: 'App preferences' },
        ].map((item, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-sm flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <h3 className="font-medium text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            </div>
            <span className="text-gray-400">›</span>
          </div>
        ))}
      </div>
    </div>
  );
}