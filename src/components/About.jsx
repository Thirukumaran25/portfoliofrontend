import React from 'react'

const About = ({ services, activeSection, setActiveSection }) => {
  const navigationItems = [
    { id: 'about', label: 'About' },
    { id: 'resume', label: 'Resume' },
    { id: 'portfolio', label: 'Portfolio'},
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' }
  ]

  return (
    <div className="p-4 lg:p-8 max-w-full overflow-hidden mobile-container">
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex justify-center mb-8">
        <div className="bg-gray-800 rounded-lg px-4 lg:px-8 py-4 flex flex-wrap justify-center gap-2 lg:gap-8">
          {navigationItems.map((item) => (
            <span
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`cursor-pointer transition-colors ${
                activeSection === item.id
                  ? 'text-yellow-500 border-b-2 border-yellow-500 pb-1'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {item.label}
            </span>
          ))}
        </div>
      </nav>

      {/* About Me Section */}
      <div className="mb-12">
        <h1 className="text-2xl lg:text-4xl font-bold text-white mb-4">
          About Me
          <div className="w-16 h-1 bg-yellow-500 mt-2"></div>
        </h1>
        
        <div className="space-y-4 text-gray-300 leading-relaxed mobile-text">
          <p>
            A passionate Python Fullstack developer with strong expertise in cross-platform apps, APIs, and state management solutions. Proven track record in delivering cutting-edge solutions, including API integration, third-party libraries, and performance optimization. Adept at debugging to ensure high-quality, responsive apps and An agile collaborator committed to staying current with industry trends.
          </p>
          <p>
            If you're seeking a skilled Fullstack developer to breathe life into your project and exceed your expectations, I am here to collaborate and create magic together. Reach out, and let's transform your vision into a reality!
          </p>
        </div>
      </div>

      {/* What I'm Doing Section */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-white mb-8">
          What I'm Doing
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-800 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center mr-4">
                  <i className={`${service.icon_class} text-2xl text-yellow-500`}></i>
                </div>
                <h3 className="text-xl font-semibold text-white">{service.title}</h3>
              </div>
              <p className="text-gray-300">{service.description}</p>
            </div>
          ))}
          {services.length === 0 && (
            <>
              <div className="bg-gray-800 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center mr-4">
                    <i className="fas fa-code text-2xl text-yellow-500"></i>
                  </div>
                  <h3 className="text-xl font-semibold text-white">Web Development</h3>
                </div>
                <p className="text-gray-300">High-quality development of sites at the professional level.</p>
              </div>
              <div className="bg-gray-800 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center mr-4">
                    <i className="fas fa-server text-2xl text-yellow-500"></i>
                  </div>
                  <h3 className="text-xl font-semibold text-white">Backend Development</h3>
                </div>
                <p className="text-gray-300">High-performance backend services designed for scalability and seamless user experience.</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default About
