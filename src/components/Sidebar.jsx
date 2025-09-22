import React from 'react'

const Sidebar = ({ profile }) => {

  return (
    <div className="hidden lg:flex fixed left-0 top-0 w-80 h-full bg-gray-800 p-8 flex-col">
      {/* Profile Section */}
      <div className="text-center mb-8">
        <div className="relative inline-block mb-4">
          <div className="w-32 h-32 rounded-full bg-gray-700 flex items-center justify-center mx-auto">
            {profile?.avatar ? (
              <img 
                src={profile.avatar} 
                alt={profile.name}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-4xl font-bold">
                {profile?.name?.charAt(0) || 'T'}
              </div>
            )}
          </div>
          <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-800"></div>
        </div>
        
        <h1 className="text-2xl font-bold text-white mb-2">
          {profile?.name || 'Thirukumaran'}
        </h1>
        
        <div className="inline-block bg-gray-700 text-gray-300 px-4 py-2 rounded-full text-sm">
          {profile?.title || 'Software Developer'}
        </div>
      </div>

      {/* Contact Information */}
      <div className="space-y-4 mb-8">
        <div className="flex items-center text-gray-300">
          <svg className="w-5 h-5 mr-3 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
          </svg>
          <span className="text-sm">{profile?.email || 'your.email@example.com'}</span>
        </div>
        
        <div className="flex items-center text-gray-300">
          <svg className="w-5 h-5 mr-3 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>
          <span className="text-sm">{profile?.phone || '+1 234 567 8900'}</span>
        </div>
        
        <div className="flex items-center text-gray-300">
          <svg className="w-5 h-5 mr-3 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          <span className="text-sm">{profile?.location || 'Your City, Country'}</span>
        </div>
      </div>

      {/* Social Links */}
      <div className="flex space-x-4 mb-8">
        {profile?.social_links?.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors"
          >
            <i className={`${link.icon_class} text-white`}></i>
          </a>
        ))}
        {(!profile?.social_links || profile.social_links.length === 0) && (
          <>
            <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors">
              <i className="fab fa-linkedin text-white"></i>
            </a>
            <a href="https://github.com/Thirukumaran25" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors">
              <i className="fab fa-github text-white"></i>
            </a>
            
            <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors">
              <i className="fab fa-twitter text-white"></i>
            </a>
          </>
        )}
      </div>

    </div>
  )
}

export default Sidebar
