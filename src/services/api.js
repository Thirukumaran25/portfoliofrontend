import axios from 'axios'

const API_BASE_URL = 'https://portfoliobackend-w4pf.onrender.com/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const portfolioAPI = {
  // Profile
  getProfile: async () => {
    const response = await api.get('/profiles/')
    return response.data[0] 
  },

  // Services
  getServices: async () => {
    const response = await api.get('/services/')
    return response.data
  },

  // Skills
  getSkills: async () => {
    const response = await api.get('/skills/')
    return response.data
  },

  // Education
  getEducation: async () => {
    const response = await api.get('/education/')
    return response.data
  },

  // Experience
  getExperience: async () => {
    const response = await api.get('/experience/')
    return response.data
  },

  // Projects
  getProjects: async () => {
    const response = await api.get('/projects/')
    return response.data
  },

  getFeaturedProjects: async () => {
    const response = await api.get('/projects/featured/')
    return response.data
  },

  getProjectsByCategory: async (category) => {
    const response = await api.get(`/projects/by_category/?category=${category}`)
    return response.data
  },

  // Blog
  getBlogPosts: async () => {
    const response = await api.get('/blog/')
    return response.data
  },

  getBlogPost: async (slug) => {
    const response = await api.get(`/blog/${slug}/`)
    return response.data
  },

  // Contact
  sendContactMessage: async (messageData) => {
    const response = await api.post('/contact/', messageData)
    return response.data
  },
}

export default api
