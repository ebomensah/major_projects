import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      // TODO: Implement actual login API call
      console.log('Login attempt:', { email, password })
      
      // Simulate successful login
      localStorage.setItem('access_token', 'mock-token')
      
      // For demo purposes, redirect based on email domain
      // TODO: Replace with actual role-based logic from API response
      if (email.includes('doctor') || email.includes('dr.')) {
        localStorage.setItem('user_role', 'doctor')
        console.log('Redirecting to doctor dashboard for email:', email)
        navigate('/doctor-dashboard')
      } else {
        localStorage.setItem('user_role', 'patient')
        console.log('Redirecting to patient dashboard for email:', email)
        navigate('/patient-dashboard')
      }
    } catch (error) {
      console.error('Login failed:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Medical Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Floating Digital Medical Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 text-4xl text-blue-400 animate-pulse">🖥️</div>
        <div className="absolute top-60 right-20 text-5xl text-cyan-400 animate-bounce">🩺</div>
        <div className="absolute bottom-40 left-20 text-3xl text-blue-300 animate-pulse">💻</div>
        <div className="absolute bottom-20 right-10 text-4xl text-cyan-300 animate-bounce">�</div>
        <div className="absolute top-40 left-1/2 text-3xl text-blue-200 animate-pulse">⚕️</div>
        <div className="absolute top-80 left-1/4 text-3xl text-cyan-200 animate-bounce">�</div>
        <div className="absolute bottom-60 right-1/3 text-3xl text-blue-200 animate-pulse">�</div>
      </div>

      {/* Digital Particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
        <div className="absolute top-3/4 right-1/4 w-3 h-3 bg-cyan-400 rounded-full animate-ping animation-delay-1000"></div>
        <div className="absolute top-1/2 left-3/4 w-1 h-1 bg-blue-300 rounded-full animate-ping animation-delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-md w-full mx-auto space-y-8">
        {/* Futuristic Logo and Header */}
        <div className="text-center">
          <div className="flex justify-center items-center mb-6">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 rounded-2xl flex items-center justify-center shadow-2xl border border-blue-400/30">
                <span className="text-white text-3xl">🩺</span>
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-cyan-400 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-blue-400 rounded-full animate-ping"></div>
            </div>
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent mb-2">
            Digital Health Portal
          </h2>
          <h3 className="text-2xl font-semibold text-cyan-200 mb-2">
            Doctors Without Borders
          </h3>
          <p className="text-lg text-blue-300 mb-4">Advanced Medical Technology Platform</p>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 mx-auto rounded-full"></div>
        </div>

        {/* Digital Demo Instructions */}
        <div className="bg-white border border-blue-200 rounded-2xl p-6 shadow-lg">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center">
                <span className="text-white text-lg">💻</span>
              </div>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-blue-700 mb-3 flex items-center">
                <span className="mr-2">🔐</span>
                Digital Access Credentials
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center p-3 bg-blue-900/40 rounded-lg border border-blue-400/20">
                  <span className="text-blue-400 mr-3 text-lg">👨‍⚕️</span>
                  <div>
                    <span className="text-cyan-200 font-medium">Medical Professional Access:</span>
                    <p className="text-blue-300 text-xs">Use email containing "doctor" or "dr."</p>
                  </div>
                </div>
                <div className="flex items-center p-3 bg-cyan-900/40 rounded-lg border border-cyan-400/20">
                  <span className="text-cyan-400 mr-3 text-lg">🏥</span>
                  <div>
                    <span className="text-cyan-200 font-medium">Patient Portal Access:</span>
                    <p className="text-cyan-300 text-xs">Use any other email address</p>
                  </div>
                </div>
                <div className="flex items-center p-3 bg-slate-800/40 rounded-lg border border-slate-400/20">
                  <span className="text-slate-300 mr-3 text-lg">🔑</span>
                  <div>
                    <span className="text-slate-200 font-medium">Security Key:</span>
                    <p className="text-slate-400 text-xs">Any password (demo environment)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Futuristic Login Interface */}
        <div className="bg-slate-800/60 backdrop-blur-xl shadow-2xl rounded-3xl p-8 border border-blue-500/30 relative overflow-hidden">
          {/* Glowing border effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-transparent to-cyan-600/20 rounded-3xl"></div>
          
          <form className="relative z-10 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-5">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-blue-700 mb-3">
                  <span className="flex items-center">
                    <span className="mr-2 text-lg">📧</span>
                    Digital Identity
                  </span>
                </label>
                <div className="relative">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="w-full px-4 py-4 bg-white border border-blue-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-900 placeholder-gray-500"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-blue-700 mb-3">
                  <span className="flex items-center">
                    <span className="mr-2 text-lg">�</span>
                    Security Protocol
                  </span>
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    className="w-full px-4 py-4 bg-white border border-blue-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-900 placeholder-gray-500"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Futuristic Sign In Button */}
            <div>
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-4 px-6 border border-transparent text-lg font-semibold rounded-xl text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                {/* Button glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-xl blur opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <span className="relative flex items-center justify-center">
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span className="text-cyan-100">Establishing Connection...</span>
                    </>
                  ) : (
                    <>
                      <span className="mr-3 text-xl">🚀</span>
                      <span>Access Digital Portal</span>
                      <span className="ml-3 text-lg">→</span>
                    </>
                  )}
                </span>
              </button>
            </div>
          </form>
        </div>

        {/* Futuristic Registration Links */}
        <div className="text-center">
          <p className="text-cyan-200 mb-6 text-lg">
            Initialize New Digital Identity
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/patient-register"
              className="group flex items-center justify-center px-6 py-4 border border-cyan-400/30 rounded-xl text-cyan-300 bg-cyan-900/20 hover:bg-cyan-800/40 font-medium transition-all duration-300 hover:shadow-lg backdrop-blur-sm relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative flex items-center">
                <span className="mr-3 text-xl">🏥</span>
                <div className="text-left">
                  <div className="text-sm font-bold">Patient Portal</div>
                  <div className="text-xs text-cyan-400">Initialize Patient ID</div>
                </div>
              </span>
            </a>
            <a
              href="/doctor-register"
              className="group flex items-center justify-center px-6 py-4 border border-blue-400/30 rounded-xl text-blue-300 bg-blue-900/20 hover:bg-blue-800/40 font-medium transition-all duration-300 hover:shadow-lg backdrop-blur-sm relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative flex items-center">
                <span className="mr-3 text-xl">👨‍⚕️</span>
                <div className="text-left">
                  <div className="text-sm font-bold">Medical Professional</div>
                  <div className="text-xs text-blue-400">Register Medical License</div>
                </div>
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
