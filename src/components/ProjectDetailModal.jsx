import React from 'react'

const ProjectDetailModal = ({ project, isOpen, onClose }) => {
  if (!isOpen || !project) return null

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gray-900 border-b border-gray-700 p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <button
              onClick={onClose}
              className="text-white hover:text-gray-300 transition-colors flex items-center space-x-2"
            >
              <i className="fas fa-arrow-left"></i>
              <span>Back to Projects</span>
            </button>
            <div className="flex space-x-3">
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2"
                >
                  <i className="fab fa-github"></i>
                  <span>GitHub</span>
                </a>
              )}
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2"
                >
                  <i className="fas fa-external-link-alt"></i>
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Project Icon and Title */}
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gray-800 rounded-xl flex items-center justify-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <i className="fas fa-code text-white text-xl"></i>
                  </div>
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                    {project.title}
                  </h1>
                  <p className="text-gray-300 text-lg mt-2">
                    {project.description}
                  </p>
                  <div className="flex space-x-2 mt-4">
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      LIVE
                    </span>
                    <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Project Overview */}
              <div>
                <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                  <i className="fas fa-code text-purple-500 mr-2"></i>
                  Project Overview
                </h2>
                <div className="bg-gray-800 rounded-xl p-6">
                  <p className="text-gray-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  Key Features
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    'Responsive Design',
                    'Modern UI/UX',
                    'Cross-browser Compatibility',
                    'Performance Optimized',
                    'SEO Friendly',
                    'Mobile First',
                    'Accessibility Features',
                    'Clean Code Architecture'
                  ].map((feature, index) => (
                    <div
                      key={index}
                      className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-green-500 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center space-x-3">
                        <i className="fas fa-check text-green-500"></i>
                        <span className="text-white font-medium">{feature}</span>
                        {index === 1 && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse ml-auto"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* Project Links */}
              <div className="bg-gray-800 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                  <i className="fas fa-link text-blue-500 mr-2"></i>
                  Project Links
                </h3>
                <div className="space-y-3">
                  {project.frontend_link && (
                    <a
                      href={project.frontend_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors group"
                    >
                      <div className="flex items-center space-x-3">
                        <i className="fas fa-desktop text-blue-400"></i>
                        <span className="text-gray-300">Frontend</span>
                      </div>
                      <i className="fas fa-external-link-alt text-gray-400 group-hover:text-white transition-colors"></i>
                    </a>
                  )}
                  
                  {project.backend_link && (
                    <a
                      href={project.backend_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors group"
                    >
                      <div className="flex items-center space-x-3">
                        <i className="fas fa-server text-green-400"></i>
                        <span className="text-gray-300">Backend</span>
                      </div>
                      <i className="fas fa-external-link-alt text-gray-400 group-hover:text-white transition-colors"></i>
                    </a>
                  )}
                  
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors group"
                    >
                      <div className="flex items-center space-x-3">
                        <i className="fas fa-globe text-purple-400"></i>
                        <span className="text-gray-300">Live Demo</span>
                      </div>
                      <i className="fas fa-external-link-alt text-gray-400 group-hover:text-white transition-colors"></i>
                    </a>
                  )}
                  
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors group"
                    >
                      <div className="flex items-center space-x-3">
                        <i className="fab fa-github text-gray-400"></i>
                        <span className="text-gray-300">GitHub</span>
                      </div>
                      <i className="fas fa-external-link-alt text-gray-400 group-hover:text-white transition-colors"></i>
                    </a>
                  )}
                  
                  {!project.frontend_link && !project.backend_link && !project.live_url && !project.github_url && (
                    <div className="text-center text-gray-500 py-4">
                      <i className="fas fa-link text-2xl mb-2"></i>
                      <p>No links available for this project</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Technologies Used */}
              <div className="bg-gray-800 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                  <i className="fas fa-bolt text-purple-500 mr-2"></i>
                  Technologies Used
                </h3>
                {project.technologies && project.technologies.length > 0 && (
                    <div className="mt-4">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, index) => (
                          <span
                            key={index}
                            className="bg-gray-700 text-blue-400 px-3 py-1 rounded-full text-sm border border-blue-500"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
              </div>

              {/* Development Timeline */}
              {/* <div className="bg-gray-800 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                  <i className="fas fa-calendar text-blue-500 mr-2"></i>
                  Development Timeline
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Planning & Design</span>
                    <span className="text-purple-500 font-semibold">1 week</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Frontend Development</span>
                    <span className="text-purple-500 font-semibold">2 weeks</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Backend Development</span>
                    <span className="text-purple-500 font-semibold">1 week</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Testing & Deployment</span>
                    <span className="text-purple-500 font-semibold">1 week</span>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetailModal
