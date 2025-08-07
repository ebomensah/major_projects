import { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface ServiceCardProps {
  icon: ReactNode
  title: string
  description: string
  buttonText: string
  buttonLink: string
  gradient: string
}

const ServiceCard = ({ icon, title, description, buttonText, buttonLink, gradient }: ServiceCardProps) => {
  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
      {/* Card Header with Gradient */}
      <div className={`${gradient} p-6 relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="relative z-10 flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl mb-4">
          <div className="text-white text-3xl">
            {icon}
          </div>
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      </div>

      {/* Card Body */}
      <div className="p-6">
        <p className="text-gray-600 leading-relaxed mb-6">
          {description}
        </p>
        
        <Link
          to={buttonLink}
          className="inline-flex items-center space-x-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200 group"
        >
          <span>{buttonText}</span>
          <svg 
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  )
}

const ServiceHighlights = () => {
  const services = [
    {
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-8 h-8">
          <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.82,11.69,4.82,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/>
        </svg>
      ),
      title: "Our Services",
      description: "Comprehensive medical services including general medicine, specialist consultations, emergency care, and preventive health programs. Our state-of-the-art facility ensures the highest quality of care.",
      buttonText: "Explore Services",
      buttonLink: "/services",
      gradient: "bg-gradient-to-r from-blue-600 to-blue-500"
    },
    {
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-8 h-8">
          <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
        </svg>
      ),
      title: "Request an Appointment",
      description: "Schedule your consultation with our expert medical professionals. Choose from available time slots and get confirmation instantly. We offer both in-person and telemedicine appointments.",
      buttonText: "Book Now",
      buttonLink: "/appointment-booking",
      gradient: "bg-gradient-to-r from-teal-600 to-teal-500"
    },
    {
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-8 h-8">
          <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
        </svg>
      ),
      title: "Refer a Patient",
      description: "Refer your patients to our specialized care team. Our seamless referral system ensures continuity of care and efficient communication between healthcare providers.",
      buttonText: "Start Referral",
      buttonLink: "/referral",
      gradient: "bg-gradient-to-r from-purple-600 to-purple-500"
    },
    {
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-8 h-8">
          <path d="M9.5 3A6.5 6.5 0 0 1 16 9.5c0 1.61-.59 3.09-1.56 4.23l.27.27h.79l5 5-1.5 1.5-5-5v-.79l-.27-.27C12.59 16.41 11.11 17 9.5 17A6.5 6.5 0 0 1 3 10.5A6.5 6.5 0 0 1 9.5 3m0 2C7 5 5 7 5 9.5S7 14 9.5 14 14 12 14 9.5 12 5 9.5 5z"/>
        </svg>
      ),
      title: "Lab Diagnostics",
      description: "Advanced laboratory services with state-of-the-art equipment. Get accurate results quickly with our comprehensive range of diagnostic tests and health screenings.",
      buttonText: "View Tests",
      buttonLink: "/lab-diagnostics",
      gradient: "bg-gradient-to-r from-green-600 to-green-500"
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Healthcare Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover comprehensive medical care designed around your needs. 
            From routine check-ups to specialized treatments, we're here for your health journey.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              buttonText={service.buttonText}
              buttonLink={service.buttonLink}
              gradient={service.gradient}
            />
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Need Immediate Medical Attention?
            </h3>
            <p className="text-gray-600 mb-6">
              Our emergency department is available 24/7 for urgent medical care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:911"
                className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-200"
              >
                Call Emergency: 911
              </a>
              <Link
                to="/emergency"
                className="border-2 border-red-600 text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-red-600 hover:text-white transition-all duration-200"
              >
                Emergency Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServiceHighlights
