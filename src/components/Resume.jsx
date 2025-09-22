import React from 'react'

const Resume = ({ education, experience, activeSection, setActiveSection }) => {
  const navigationItems = [
    { id: 'about', label: 'About' },
    { id: 'resume', label: 'Resume' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' }
  ]
  const formatDate = (dateString) => {
    if (!dateString) return 'Present'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  }

  const formatDuration = (startDate, endDate, isCurrent) => {
    if (isCurrent) {
      const start = new Date(startDate)
      const now = new Date()
      const diffTime = Math.abs(now - start)
      const diffMonths = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 30))
      const years = Math.floor(diffMonths / 12)
      const months = diffMonths % 12
      
      if (years > 0) {
        return `${years}yr, ${months} mos`
      }
      return `${months} mos`
    }
    
    if (!endDate) return 'Present'
    
    const start = new Date(startDate)
    const end = new Date(endDate)
    const diffTime = Math.abs(end - start)
    const diffMonths = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 30))
    const years = Math.floor(diffMonths / 12)
    const months = diffMonths % 12
    
    if (years > 0) {
      return `${years}yr, ${months} mos`
    }
    return `${months} mos`
  }

  return (
    <div className="p-4 lg:p-8 max-w-full overflow-hidden">
      {/* Navigation */}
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

      {/* Resume Header */}
      {/* <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl lg:text-4xl font-bold text-white">Resume</h1>
        <button className="bg-yellow-500 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors flex items-center">
          <i className="fas fa-download mr-2"></i>
          Download CV
        </button>
      </div> */}

      {/* Education Section */}
      <div className="mb-12">
        <div className="flex items-center mb-6">
          <i className="fas fa-graduation-cap text-2xl text-yellow-500 mr-4"></i>
          <h2 className="text-2xl font-bold text-white">Education</h2>
        </div>
        
        <div className="space-y-6">
          {education.map((edu, index) => (
            <div key={index} className="bg-gray-800 p-6 rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
                <span className="text-gray-400 text-sm">
                  {formatDate(edu.start_date)} - {edu.is_current ? 'Present' : formatDate(edu.end_date)}
                </span>
              </div>
              <p className="text-yellow-500 font-medium mb-2">{edu.institution}</p>
              {edu.description && (
                <p className="text-gray-300">{edu.description}</p>
              )}
            </div>
          ))}
          {/* {education.length === 0 && (
            <div className="bg-gray-800 p-6 rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-white">Bachelor of Science in Computer Science and Information Technology (B.Sc. CSIT)</h3>
                <span className="text-gray-400 text-sm">2017 - 2021</span>
              </div>
              <p className="text-yellow-500 font-medium mb-2">Nihareeka College Of Management And Information Technology</p>
            </div>
          )} */}
        </div>
      </div>

      {/* Experience Section */}
      <div>
        <div className="flex items-center mb-6">
          <i className="fas fa-briefcase text-2xl text-yellow-500 mr-4"></i>
          <h2 className="text-2xl font-bold text-white">Experience</h2>
        </div>
        
        <div className="space-y-6">
          {experience.map((exp, index) => (
            <div key={index} className="bg-gray-800 p-6 rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                <span className="text-gray-400 text-sm">
                  {formatDate(exp.start_date)} - {exp.is_current ? 'Present' : formatDate(exp.end_date)} • {formatDuration(exp.start_date, exp.end_date, exp.is_current)}
                </span>
              </div>
              <p className="text-yellow-500 font-medium mb-2">{exp.company}</p>
              <p className="text-gray-400 text-sm mb-4">{exp.location}</p>
              <p className="text-gray-300 mb-4">{exp.description}</p>
              {exp.responsibilities && exp.responsibilities.length > 0 && (
                <ul className="space-y-2">
                  {exp.responsibilities.map((responsibility, idx) => (
                    <li key={idx} className="text-gray-300 flex items-start">
                      <span className="text-yellow-500 mr-2">•</span>
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          {/* {experience.length === 0 && (
            <>
              <div className="bg-gray-800 p-6 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold text-white">Mid-Level Flutter Developer</h3>
                  <span className="text-gray-400 text-sm">Aug, 2024 - Feb, 2025 • 7 mos</span>
                </div>
                <p className="text-yellow-500 font-medium mb-2">Tokma Technologies</p>
                <p className="text-gray-400 text-sm mb-4">Kathmandu, Nepal</p>
                <ul className="space-y-2">
                  <li className="text-gray-300 flex items-start">
                    <span className="text-yellow-500 mr-2">•</span>
                    <span>Developed new features and implemented UI designs into code using Flutter.</span>
                  </li>
                  <li className="text-gray-300 flex items-start">
                    <span className="text-yellow-500 mr-2">•</span>
                    <span>Designed and created custom e-form features including scrolling features and data entries.</span>
                  </li>
                  <li className="text-gray-300 flex items-start">
                    <span className="text-yellow-500 mr-2">•</span>
                    <span>Integrated Google and Facebook sign-in for user authentication.</span>
                  </li>
                </ul>
              </div>
            </>
          )} */}
        </div>
      </div>
    </div>
  )
}

export default Resume
