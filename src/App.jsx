import React, { useState, useEffect } from 'react'
import { portfolioAPI } from './services/api'
import Sidebar from './components/Sidebar'
import About from './components/About'
import Resume from './components/Resume'
import Portfolio from './components/Portfolio'
import Skills from './components/Skills'
import Contact from './components/Contact'
import './App.css'


function App() {
  const [activeSection, setActiveSection] = useState('about')
  const [profile, setProfile] = useState(null)
  const [services, setServices] = useState([])
  const [skills, setSkills] = useState([])
  const [education, setEducation] = useState([])
  const [experience, setExperience] = useState([])
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          profileData,
          servicesData,
          skillsData,
          educationData,
          experienceData,
          projectsData
        ] = await Promise.all([
          portfolioAPI.getProfile(),
          portfolioAPI.getServices(),
          portfolioAPI.getSkills(),
          portfolioAPI.getEducation(),
          portfolioAPI.getExperience(),
          portfolioAPI.getProjects()
        ])

        console.log('Fetched data:', {
          profile: profileData,
          services: servicesData,
          skills: skillsData,
          education: educationData,
          experience: experienceData,
          projects: projectsData
        })

        setProfile(profileData)
        setServices(servicesData)
        setSkills(skillsData)
        setEducation(educationData)
        setExperience(experienceData)
        setProjects(projectsData)
      } catch (error) {
        console.error('Error fetching data:', error)
        setProfile({
          name: "Thirukumaran",
          title: "Software Developer",
          email: "kumaran.shadow@gmail.com",
          phone: "+91 9445825426",
          location: "Dharmapuri, Tamilnadu",
          about_text: "A passionate Python Fullstack developer with strong expertise in cross-platform apps, APIs, and state management solutions. Proven track record in delivering cutting-edge solutions, including API integration, third-party libraries, and performance optimization. Adept at debugging to ensure high-quality, responsive apps and An agile collaborator committed to staying current with industry trends."
        })
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const renderSection = () => {
    switch (activeSection) {
      case 'about':
        return <About services={services} skills={skills} activeSection={activeSection} setActiveSection={setActiveSection} />
      case 'resume':
        return <Resume education={education} experience={experience} activeSection={activeSection} setActiveSection={setActiveSection} />
      case 'portfolio':
        return <Portfolio projects={projects} activeSection={activeSection} setActiveSection={setActiveSection} />
      case 'skills':
        return <Skills skills={skills} activeSection={activeSection} setActiveSection={setActiveSection} />
      case 'contact':
        return <Contact activeSection={activeSection} setActiveSection={setActiveSection} />
      default:
        return <About services={services} skills={skills} activeSection={activeSection} setActiveSection={setActiveSection} />
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Mobile Header */}
      <div className="lg:hidden bg-gray-800 border-b border-gray-700 px-4 py-3 sticky top-0 z-40">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">
                {profile?.name || 'Thirukumaran'}
              </h1>
              <p className="text-xs text-gray-400">
                {profile?.title || 'Software Developer'}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-yellow-500 capitalize font-medium bg-gray-700 px-3 py-1 rounded-full">
              {activeSection}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row">
        <Sidebar 
          profile={profile} 
        />
        <main className="flex-1 lg:ml-80 pt-4 lg:pt-0 pb-20 lg:pb-0">
          {renderSection()}
        </main>
      </div>
      
      {/* Mobile Quick Access Navigation */}
      <div className="lg:hidden fixed bottom-4 right-4 z-50">
        {/* Floating Action Button */}
        <div className="relative">
          <button
            onClick={() => setActiveSection('about')}
            className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 fab-animation"
          >
            <i className="fas fa-home text-xl"></i>
          </button>
        </div>
        
        {/* Quick Access Menu */}
        <div className="absolute bottom-16 right-0 mb-2 space-y-2">
          {[
            { id: 'resume', icon: 'fas fa-file', color: 'bg-blue-500', label: 'Resume' },
            { id: 'skills', icon: 'fas fa-code', color: 'bg-purple-500', label: 'Skills' },
            { id: 'portfolio', icon: 'fas fa-briefcase', color: 'bg-orange-500', label: 'Work' },
            { id: 'contact', icon: 'fas fa-envelope', color: 'bg-yellow-500', label: 'Contact' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 ${
                activeSection === item.id ? 'ring-2 ring-white ring-opacity-50' : ''
              }`}
              title={item.label}
            >
              <i className={`${item.icon} text-sm`}></i>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
