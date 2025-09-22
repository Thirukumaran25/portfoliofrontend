import React, { useState } from 'react'
import ProjectDetailModal from './ProjectDetailModal'

const Portfolio = ({ projects, activeSection, setActiveSection }) => {
  const navigationItems = [
    { id: 'about', label: 'About' },
    { id: 'resume', label: 'Resume' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' }
  ]
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  const filters = [
    { id: 'all', label: 'All' },
    { id: 'applications', label: 'Applications' },
    { id: 'web development', label: 'Web development' },
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  const handleViewDetails = (project) => {
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedProject(null)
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

      {/* Portfolio Header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-4xl font-bold text-white mb-6">Portfolio</h1>
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 lg:gap-4">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeFilter === filter.id
                  ? 'bg-yellow-500 text-gray-900 font-semibold'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
        {filteredProjects.map((project, index) => (
          <div key={index} className="group relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/20">
            {/* Card Header */}
            <div className="h-8 bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-between px-4">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              </div>
              <div className="flex space-x-2">
                <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                  LIVE
                </span>
                <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                  {project.category?.toUpperCase() || 'WEB'}
                </span>
              </div>
            </div>
            
            {/* Project Visual Area */}
            <div className="h-48 bg-gray-700 relative overflow-hidden">
              {project.image ? (
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-2xl font-bold mx-auto mb-2">
                      {project.title.charAt(0)}
                    </div>
                    <div className="text-gray-400 text-sm">Project Preview</div>
                  </div>
                </div>
              )}
              
              {/* Overlay with code-like elements */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute top-4 left-4 text-white text-xs font-mono">
                  <div className="bg-gray-800/80 px-2 py-1 rounded mb-1">
                    {project.title.replace(/\s+/g, '').toLowerCase()}.js
                  </div>
                  <div className="bg-gray-800/80 px-2 py-1 rounded">
                    ✓ Ready
                  </div>
                </div>
              </div>
            </div>
            
            {/* Card Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                {project.description || 'A modern web application built with cutting-edge technologies and best practices.'}
              </p>
              
              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-4">
                {(project.technologies || ['React', 'Node.js', 'MongoDB']).slice(0, 3).map((tech, techIndex) => (
                  <span key={techIndex} className="bg-blue-500/20 text-blue-300 text-xs px-3 py-1 rounded-full border border-blue-500/30">
                    {tech}
                  </span>
                ))}
                {(project.technologies || []).length > 3 && (
                  <span className="bg-gray-600 text-gray-300 text-xs px-3 py-1 rounded-full">
                    +{(project.technologies || []).length - 3}
                  </span>
                )}
              </div>
              
              {/* Action Buttons */}
              <div className="flex items-center justify-between">
                <div className="flex space-x-3">
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      <i className="fab fa-github text-lg"></i>
                    </a>
                  )}
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      <i className="fas fa-external-link-alt text-lg"></i>
                    </a>
                  )}
                </div>
                
                <button 
                  onClick={() => handleViewDetails(project)}
                  className="text-white text-sm font-medium hover:text-yellow-400 transition-colors flex items-center group"
                >
                  VIEW DETAILS 
                  <i className="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {filteredProjects.length === 0 && (
          <>
          </>
        )}
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  )
}

export default Portfolio
