const Navbar = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center">
          <h2 className="text-lg font-semibold text-gray-800">
            Welcome to Medical Portal
          </h2>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <span className="text-lg">🔔</span>
          </button>
          
          {/* User menu */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">DR</span>
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-gray-700">Dr. Smith</p>
              <p className="text-xs text-gray-500">Medical Officer</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
