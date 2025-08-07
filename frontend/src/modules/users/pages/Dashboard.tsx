const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome to the Doctors Without Borders medical portal</p>
      </div>

      {/* Navigation to Specific Dashboards */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-yellow-800 mb-4">Choose Your Dashboard</h2>
        <p className="text-yellow-700 mb-4">This is the general dashboard. Please navigate to your specific portal:</p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="/patient-dashboard"
            className="flex-1 bg-medical-600 hover:bg-medical-700 text-white font-medium py-3 px-6 rounded-lg text-center transition-colors"
          >
            🏥 Patient Portal
          </a>
          <a
            href="/doctor-dashboard"
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-6 rounded-lg text-center transition-colors"
          >
            👨‍⚕️ Doctor Portal
          </a>
        </div>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-primary-100">
              <span className="text-primary-600 text-xl">📅</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Today's Appointments</p>
              <p className="text-2xl font-bold text-gray-900">12</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-medical-100">
              <span className="text-medical-600 text-xl">👥</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Patients</p>
              <p className="text-2xl font-bold text-gray-900">248</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-yellow-100">
              <span className="text-yellow-600 text-xl">⏰</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">6</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100">
              <span className="text-green-600 text-xl">✅</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-gray-900">32</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Appointments</h3>
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Patient {item}</p>
                  <p className="text-sm text-gray-500">10:00 AM - Consultation</p>
                </div>
                <span className="px-2 py-1 text-xs font-medium bg-primary-100 text-primary-600 rounded-full">
                  Scheduled
                </span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left p-3 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors">
              <span className="font-medium text-primary-700">Schedule New Appointment</span>
            </button>
            <button className="w-full text-left p-3 bg-medical-50 hover:bg-medical-100 rounded-lg transition-colors">
              <span className="font-medium text-medical-700">View Patient Records</span>
            </button>
            <button className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
              <span className="font-medium text-gray-700">Check Messages</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
