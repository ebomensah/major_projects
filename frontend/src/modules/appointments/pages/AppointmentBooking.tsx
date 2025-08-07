import { useState } from 'react'

interface Doctor {
  id: number
  name: string
  specialty: string
  rating: number
  experience: string
  image: string
  availableSlots: string[]
}

const AppointmentBooking = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<string>('')
  const [showSlots, setShowSlots] = useState(false)

  const doctors: Doctor[] = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'General Medicine',
      rating: 4.9,
      experience: '15 years',
      image: '/api/placeholder/120/120',
      availableSlots: ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM']
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialty: 'Cardiology',
      rating: 4.8,
      experience: '12 years',
      image: '/api/placeholder/120/120',
      availableSlots: ['9:30 AM', '10:30 AM', '1:00 PM', '2:30 PM', '3:30 PM', '5:00 PM']
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      specialty: 'Pediatrics',
      rating: 4.9,
      experience: '10 years',
      image: '/api/placeholder/120/120',
      availableSlots: ['8:30 AM', '9:30 AM', '11:00 AM', '1:30 PM', '2:30 PM', '4:30 PM']
    }
  ]

  const handleDoctorSelect = (doctor: Doctor) => {
    setSelectedDoctor(doctor)
    setShowSlots(true)
    setSelectedSlot('')
  }

  const handleSlotSelect = (slot: string) => {
    setSelectedSlot(slot)
  }

  const handleBookAppointment = () => {
    if (selectedDoctor && selectedSlot) {
      // TODO: Implement actual booking API
      console.log('Booking appointment:', {
        doctor: selectedDoctor.name,
        date: selectedDate,
        time: selectedSlot
      })
      alert(`Appointment booked with ${selectedDoctor.name} on ${selectedDate} at ${selectedSlot}`)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-blue-400/20 animate-pulse"></div>
      </div>
      
      {/* Medical Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
              </svg>
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Smart Appointment Booking
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Experience next-generation healthcare scheduling with our AI-powered appointment system
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Doctor Selection */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-blue-200 rounded-2xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
                <svg className="w-6 h-6 text-emerald-600 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2c-4.97 0-9 4.03-9 9 0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11c0-4.97-4.03-9-9-9zm-1.85 14L7 12.85l1.41-1.41L10.15 13l5.44-5.44L17 9l-6.85 7z"/>
                </svg>
                Select Your Medical Specialist
              </h2>
              
              <div className="grid gap-6">
                {doctors.map((doctor) => (
                  <div
                    key={doctor.id}
                    className={`group border rounded-2xl p-6 cursor-pointer transition-all duration-300 transform hover:scale-[1.02] ${
                      selectedDoctor?.id === doctor.id
                        ? 'border-emerald-500 bg-emerald-50 shadow-xl shadow-emerald-500/20'
                        : 'border-gray-200 hover:border-emerald-400 bg-white hover:bg-emerald-50'
                    }`}
                    onClick={() => handleDoctorSelect(doctor)}
                  >
                    <div className="flex items-center">
                      <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                        <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2c-4.97 0-9 4.03-9 9 0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11c0-4.97-4.03-9-9-9zm-1.85 14L7 12.85l1.41-1.41L10.15 13l5.44-5.44L17 9l-6.85 7z"/>
                        </svg>
                      </div>
                      
                      <div className="ml-6 flex-1">
                        <h3 className="text-xl font-bold text-gray-800 mb-1">{doctor.name}</h3>
                        <p className="text-emerald-600 font-medium mb-2">{doctor.specialty}</p>
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center">
                            <svg className="w-4 h-4 text-yellow-500 mr-1" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                            </svg>
                            <span className="text-yellow-600 text-sm font-medium">{doctor.rating}</span>
                          </div>
                          <div className="flex items-center">
                            <svg className="w-4 h-4 text-blue-500 mr-1" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                            </svg>
                            <span className="text-blue-600 text-sm">{doctor.experience}</span>
                          </div>
                        </div>
                        
                        <div className="mt-3">
                          <span className="inline-flex items-center px-3 py-1 rounded-xl text-xs font-medium bg-emerald-100 text-emerald-700 border border-emerald-300">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></div>
                            Available Today
                          </span>
                        </div>
                      </div>

                      {selectedDoctor?.id === doctor.id && (
                        <div className="text-emerald-600">
                          <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center border border-emerald-300">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"/>
                            </svg>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Time Slots */}
            {showSlots && selectedDoctor && (
              <div className="bg-white border border-blue-200 rounded-2xl p-8 mt-6 shadow-xl">
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <svg className="w-6 h-6 text-blue-600 mr-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                  </svg>
                  Available Time Slots for {new Date(selectedDate).toLocaleDateString()}
                </h3>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {selectedDoctor.availableSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => handleSlotSelect(slot)}
                      className={`py-3 px-4 text-sm font-medium rounded-xl border transition-all duration-300 transform hover:scale-105 ${
                        selectedSlot === slot
                          ? 'bg-gradient-to-r from-emerald-500 to-blue-600 text-white border-emerald-500 shadow-lg shadow-emerald-500/25'
                          : 'bg-blue-50 text-gray-800 border-blue-200 hover:border-emerald-400 hover:bg-emerald-50'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Booking Summary */}
          <div className="space-y-6">
            {/* Date Selection */}
            <div className="bg-white border border-blue-200 rounded-2xl p-6 shadow-xl">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <svg className="w-6 h-6 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                </svg>
                Select Date
              </h3>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-all"
              />
            </div>

            {/* Booking Summary */}
            <div className="bg-white border border-blue-200 rounded-2xl p-6 shadow-xl">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <svg className="w-6 h-6 text-emerald-600 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 2 2h8c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-5.5 16L5 14.5l1.41-1.41L8.5 15.18l4.59-4.59L14.5 12 8.5 18z"/>
                </svg>
                Booking Summary
              </h3>
              
              {selectedDoctor ? (
                <div className="space-y-4">
                  <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
                    <p className="text-sm text-emerald-700 mb-1">Medical Specialist</p>
                    <p className="font-bold text-gray-800">{selectedDoctor.name}</p>
                    <p className="text-sm text-emerald-600">{selectedDoctor.specialty}</p>
                  </div>
                  
                  <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                    <p className="text-sm text-blue-700 mb-1">Appointment Date</p>
                    <p className="font-bold text-gray-800">{new Date(selectedDate).toLocaleDateString()}</p>
                  </div>
                  
                  {selectedSlot && (
                    <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
                      <p className="text-sm text-purple-700 mb-1">Time Slot</p>
                      <p className="font-bold text-gray-800">{selectedSlot}</p>
                    </div>
                  )}
                  
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <div className="flex justify-between items-center bg-gray-50 rounded-xl p-4 border border-gray-200">
                      <span className="text-sm text-gray-700">Consultation Fee</span>
                      <span className="font-bold text-emerald-600 text-lg">$50.00</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={handleBookAppointment}
                    disabled={!selectedSlot}
                    className="w-full mt-6 bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700 disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg disabled:transform-none disabled:shadow-none"
                  >
                    <div className="flex items-center justify-center space-x-2">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                      </svg>
                      <span>{selectedSlot ? 'Confirm Appointment' : 'Select Time Slot'}</span>
                    </div>
                  </button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2c-4.97 0-9 4.03-9 9 0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11c0-4.97-4.03-9-9-9zm-1.85 14L7 12.85l1.41-1.41L10.15 13l5.44-5.44L17 9l-6.85 7z"/>
                    </svg>
                  </div>
                  <p className="text-gray-800 text-center font-medium">
                    Please select a specialist to continue
                  </p>
                </div>
              )}
            </div>

            {/* Contact Info */}
            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 shadow-xl">
              <h3 className="text-xl font-bold text-orange-800 mb-3 flex items-center">
                <svg className="w-6 h-6 text-orange-700 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                Need Assistance?
              </h3>
              <p className="text-sm text-orange-800 mb-4">
                Our AI-powered support team is available 24/7 to assist you
              </p>
              <div className="space-y-3">
                <div className="flex items-center text-orange-900">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57-.35-.11-.74-.03-1.02.24l-2.2 2.2c-2.83-1.44-5.15-3.75-6.59-6.59l2.2-2.2c.27-.27.35-.67.24-1.02C8.7 6.45 8.5 5.25 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1z"/>
                  </svg>
                  <span className="text-sm font-medium">(555) 123-4567</span>
                </div>
                <div className="flex items-center text-orange-900">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                  <span className="text-sm font-medium">support@medicare.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AppointmentBooking
