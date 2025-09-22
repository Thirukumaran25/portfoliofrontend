import React from 'react'

const Skills = ({ skills, activeSection, setActiveSection }) => {
  const navigationItems = [
    { id: 'about', label: 'About' },
    { id: 'resume', label: 'Resume' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' }
  ]

  // Use backend skills data if available, otherwise use fallback
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: ['React','JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap']
    },
    {
      title: 'Backend Development',
      skills:skills.length > 0 ? skills.map(skill => skill.name) : ['Python', 'Django', 'Flask']
    },
    {
      title: 'Database & Cloud',
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Docker', 'Kubernetes']
    },
    {
      title: 'Tools & Technologies',
      skills: ['Git', 'GitHub', 'VS Code', 'Vite', 'Docker','Render']
    }
  ]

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

      {/* Skills Header */}
      <div className="mb-12">
        <h1 className="text-2xl lg:text-4xl font-bold text-white mb-4">
          Skills
          <div className="w-16 h-1 bg-yellow-500 mt-2"></div>
        </h1>
        <p className="text-gray-300 text-lg">
          Here are the technologies and tools I work with to bring ideas to life.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="space-y-12">
        {skillCategories.map((category, categoryIndex) => (
          <div key={categoryIndex} className="bg-gray-800 rounded-xl p-8 hover:bg-gray-750 transition-colors">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <div className="w-2 h-8 bg-yellow-500 rounded-full mr-4"></div>
              {category.title}
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {category.skills.map((skill, skillIndex) => (
                <div
                  key={skillIndex}
                  className="group relative bg-gray-700 rounded-lg p-4 hover:bg-gray-600 transition-all duration-300 hover:transform hover:scale-105"
                >
                  <div className="flex items-center justify-center">
                    <span className="text-white font-medium text-sm group-hover:text-yellow-400 transition-colors">
                      {skill}
                    </span>
                  </div>
                  
                  {/* Hover effect overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Additional Skills Section */}
      <div className="mt-12">
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Additional Expertise
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-yellow-400 mb-4">Soft Skills</h3>
              <div className="space-y-2">
                {['Problem Solving', 'Team Collaboration', 'Project Management', 'Communication', 'Leadership', 'Time Management'].map((skill, index) => (
                  <div key={index} className="flex items-center text-gray-300">
                    <i className="fas fa-check-circle text-yellow-500 mr-3"></i>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-yellow-400 mb-4">Certifications</h3>
              <div className="space-y-2">
                {['Python Fullstack'].map((cert, index) => (
                  <div key={index} className="flex items-center text-gray-300">
                    <i className="fas fa-certificate text-yellow-500 mr-3"></i>
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Skills
