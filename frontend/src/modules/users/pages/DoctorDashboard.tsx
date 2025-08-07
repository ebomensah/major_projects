const DoctorDashboard = () => {

  const handleLogout = () => {
    // TODO: Implement actual logout API call
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    window.location.href = '/login'
  }

  const doctorInfo = {
    name: 'Dr. Sarah Johnson',
    specialty: 'General Medicine',
    licenseId: 'MD123456',
    image: '/api/placeholder/80/80'
  }

  const todayStats = {
    totalAppointments: 12,
    completed: 8,
    pending: 4,
    nextAppointment: '2:00 PM'
  }

  const recentAppointments = [
    {
      id: 1,
      patient: 'John Doe',
      time: '10:00 AM',
      type: 'Consultation',
      status: 'Completed'
    },
    {
      id: 2,
      patient: 'Jane Smith',
      time: '11:30 AM',
      type: 'Follow-up',
      status: 'Completed'
    },
    {
      id: 3,
      patient: 'Bob Johnson',
      time: '2:00 PM',
      type: 'Consultation',
      status: 'Upcoming'
    },
    {
      id: 4,
      patient: 'Alice Wilson',
      time: '3:30 PM',
      type: 'Check-up',
      status: 'Upcoming'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 animate-pulse"></div>
      </div>
      
      {/* Medical Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
      
      {/* Header with Logout */}
      <div className="backdrop-blur-md bg-gradient-to-r from-blue-500/10 to-indigo-600/10 border-b border-blue-400/20 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2c-4.97 0-9 4.03-9 9 0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11c0-4.97-4.03-9-9-9zm-1.85 14L7 12.85l1.41-1.41L10.15 13l5.44-5.44L17 9l-6.85 7z"/>
                </svg>
              </div>
              <div className="ml-4">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  DOCTOR PORTAL
                </h1>
                <p className="text-blue-300/80 text-sm font-medium">Advanced Medical Management System</p>
              </div>
            </div>
            
            {/* Doctor Info and Logout */}
            <div className="flex items-center space-x-6">
              <div className="hidden md:flex items-center space-x-4">
                <div className="backdrop-blur-sm bg-blue-500/20 border border-blue-400/30 rounded-xl p-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-300 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-blue-900 text-sm font-bold">
                        {doctorInfo.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{doctorInfo.name}</p>
                      <p className="text-xs text-blue-300">{doctorInfo.specialty}</p>
                      <p className="text-xs text-blue-400">ID: {doctorInfo.licenseId}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="group relative px-6 py-3 bg-gradient-to-r from-red-500/20 to-red-600/20 backdrop-blur-sm border border-red-400/30 rounded-xl text-red-300 hover:text-white hover:border-red-400/60 hover:from-red-500/30 hover:to-red-600/30 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 transform group-hover:rotate-12 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
                  </svg>
                  <span className="font-medium">Logout</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-indigo-400 to-blue-300 bg-clip-text text-transparent mb-2">
            Welcome back, {doctorInfo.name}
          </h1>
          <p className="text-blue-200/80 text-lg">Your digital command center for patient care and medical excellence</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="group backdrop-blur-md bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-400/20 rounded-2xl p-6 hover:border-blue-400/40 hover:from-blue-500/20 hover:to-blue-600/20 transition-all duration-300 transform hover:scale-105 shadow-xl">
            <div className="flex items-center">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-blue-200/80">Today's Sessions</p>
                <p className="text-3xl font-bold text-white">{todayStats.totalAppointments}</p>
              </div>
            </div>
          </div>

          <div className="group backdrop-blur-md bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 border border-emerald-400/20 rounded-2xl p-6 hover:border-emerald-400/40 hover:from-emerald-500/20 hover:to-emerald-600/20 transition-all duration-300 transform hover:scale-105 shadow-xl">
            <div className="flex items-center">
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2c-4.97 0-9 4.03-9 9 0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11c0-4.97-4.03-9-9-9zm-1.85 14L7 12.85l1.41-1.41L10.15 13l5.44-5.44L17 9l-6.85 7z"/>
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-emerald-200/80">Completed</p>
                <p className="text-3xl font-bold text-white">{todayStats.completed}</p>
              </div>
            </div>
          </div>

          <div className="group backdrop-blur-md bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 border border-yellow-400/20 rounded-2xl p-6 hover:border-yellow-400/40 hover:from-yellow-500/20 hover:to-yellow-600/20 transition-all duration-300 transform hover:scale-105 shadow-xl">
            <div className="flex items-center">
              <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-yellow-200/80">Pending</p>
                <p className="text-3xl font-bold text-white">{todayStats.pending}</p>
              </div>
            </div>
          </div>

          <div className="group backdrop-blur-md bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-400/20 rounded-2xl p-6 hover:border-purple-400/40 hover:from-purple-500/20 hover:to-purple-600/20 transition-all duration-300 transform hover:scale-105 shadow-xl">
            <div className="flex items-center">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-purple-200/80">Next Session</p>
                <p className="text-2xl font-bold text-white">{todayStats.nextAppointment}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Appointments List */}
          <div className="lg:col-span-2">
            <div className="backdrop-blur-md bg-gradient-to-br from-white/5 to-white/10 border border-white/20 rounded-2xl p-8 shadow-xl">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <svg className="w-6 h-6 text-blue-400 mr-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  Today's Patient Sessions
                </h2>
                <button className="text-blue-400 hover:text-blue-300 text-sm font-medium bg-blue-500/20 px-4 py-2 rounded-lg border border-blue-400/30 hover:border-blue-400/50 transition-all">
                  View All Records
                </button>
              </div>
              
              <div className="space-y-4">
                {recentAppointments.map((appointment) => (
                  <div key={appointment.id} className="group backdrop-blur-sm bg-gradient-to-r from-white/5 to-white/10 border border-white/10 hover:border-blue-400/30 rounded-xl p-6 hover:from-blue-500/10 hover:to-indigo-500/10 transition-all duration-300 transform hover:scale-[1.02] shadow-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                          <span className="text-white text-lg font-bold">
                            {appointment.patient.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div className="ml-4">
                          <p className="font-bold text-white text-lg">{appointment.patient}</p>
                          <p className="text-blue-300 font-medium">{appointment.type}</p>
                          <div className="flex items-center mt-1">
                            <svg className="w-4 h-4 text-indigo-400 mr-1" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                            </svg>
                            <span className="text-indigo-300 text-sm">{appointment.time}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <span className={`inline-flex px-4 py-2 text-sm font-bold rounded-xl border ${
                          appointment.status === 'Completed' 
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30'
                            : appointment.status === 'Upcoming'
                            ? 'bg-blue-500/20 text-blue-300 border-blue-400/30'
                            : 'bg-yellow-500/20 text-yellow-300 border-yellow-400/30'
                        }`}>
                          {appointment.status}
                        </span>
                        {appointment.status === 'Upcoming' && (
                          <div className="mt-2 flex space-x-2">
                            <button className="bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 px-3 py-1 rounded-lg text-xs font-medium border border-emerald-400/30 transition-all">
                              Start
                            </button>
                            <button className="bg-orange-500/20 hover:bg-orange-500/30 text-orange-300 px-3 py-1 rounded-lg text-xs font-medium border border-orange-400/30 transition-all">
                              Reschedule
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Doctor Profile Card */}
            <div className="backdrop-blur-md bg-gradient-to-br from-white/5 to-white/10 border border-white/20 rounded-2xl p-6 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <svg className="w-6 h-6 text-blue-400 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2c-4.97 0-9 4.03-9 9 0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11c0-4.97-4.03-9-9-9zm-1.85 14L7 12.85l1.41-1.41L10.15 13l5.44-5.44L17 9l-6.85 7z"/>
                </svg>
                Medical Profile
              </h3>
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2c-4.97 0-9 4.03-9 9 0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11c0-4.97-4.03-9-9-9zm-1.85 14L7 12.85l1.41-1.41L10.15 13l5.44-5.44L17 9l-6.85 7z"/>
                  </svg>
                </div>
                <h4 className="font-bold text-white text-lg">{doctorInfo.name}</h4>
                <p className="text-blue-300 font-medium mb-1">{doctorInfo.specialty}</p>
                <p className="text-indigo-300 text-sm mb-4">License: {doctorInfo.licenseId}</p>
                
                <button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
                  <div className="flex items-center justify-center space-x-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                    </svg>
                    <span>Edit Profile</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="backdrop-blur-md bg-gradient-to-br from-white/5 to-white/10 border border-white/20 rounded-2xl p-6 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <svg className="w-6 h-6 text-indigo-400 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/>
                </svg>
                Medical Tools
              </h3>
              
              <div className="space-y-3">
                <button className="w-full text-left p-4 backdrop-blur-sm bg-blue-500/10 hover:bg-blue-500/20 rounded-xl transition-all duration-300 group border border-blue-400/20 hover:border-blue-400/40">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center mr-3 shadow-lg transform group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-white">Schedule Session</p>
                      <p className="text-xs text-blue-200/80">Add new patient appointment</p>
                    </div>
                  </div>
                </button>
                
                <button className="w-full text-left p-4 backdrop-blur-sm bg-emerald-500/10 hover:bg-emerald-500/20 rounded-xl transition-all duration-300 group border border-emerald-400/20 hover:border-emerald-400/40">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center mr-3 shadow-lg transform group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-white">Patient Database</p>
                      <p className="text-xs text-emerald-200/80">Access medical records</p>
                    </div>
                  </div>
                </button>
                
                <button className="w-full text-left p-4 backdrop-blur-sm bg-purple-500/10 hover:bg-purple-500/20 rounded-xl transition-all duration-300 group border border-purple-400/20 hover:border-purple-400/40">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center mr-3 shadow-lg transform group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM8 17.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5zM12 13c-1.38 0-2.5-1.12-2.5-2.5S10.62 8 12 8s2.5 1.12 2.5 2.5S13.38 13 12 13zm4-1.5c-1.38 0-2.5-1.12-2.5-2.5S14.62 7 16 7s2.5 1.12 2.5 2.5S17.38 11.5 16 11.5z"/>
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-white">Smart Prescriptions</p>
                      <p className="text-xs text-purple-200/80">AI-powered medication management</p>
                    </div>
                  </div>
                </button>
                
                <button className="w-full text-left p-4 backdrop-blur-sm bg-orange-500/10 hover:bg-orange-500/20 rounded-xl transition-all duration-300 group border border-orange-400/20 hover:border-orange-400/40">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center mr-3 shadow-lg transform group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-white">Schedule Matrix</p>
                      <p className="text-xs text-orange-200/80">Advanced time management</p>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Emergency Protocol */}
            <div className="backdrop-blur-md bg-gradient-to-br from-red-500/10 to-red-600/10 border border-red-400/20 rounded-2xl p-6 shadow-xl">
              <h3 className="text-xl font-bold text-red-300 mb-3 flex items-center">
                <svg className="w-6 h-6 text-red-400 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M15.5 1h-8A2.5 2.5 0 0 0 5 3.5v17A2.5 2.5 0 0 0 7.5 23h8a2.5 2.5 0 0 0 2.5-2.5v-17A2.5 2.5 0 0 0 15.5 1zM11.5 22c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm2.5-3h-4V4h4v15z"/>
                </svg>
                Emergency Protocol
              </h3>
              <p className="text-sm text-red-200/80 mb-4">
                Immediate response system for critical situations
              </p>
              <button className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57-.35-.11-.74-.03-1.02.24l-2.2 2.2c-2.83-1.44-5.15-3.75-6.59-6.59l2.2-2.2c.27-.27.35-.67.24-1.02C8.7 6.45 8.5 5.25 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1z"/>
                  </svg>
                  <span>Emergency: 911</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorDashboard
