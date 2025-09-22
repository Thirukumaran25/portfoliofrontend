# Portfolio Frontend

A modern, responsive portfolio website built with React and Tailwind CSS that integrates with a Django backend.

## Features

- **Dark Theme Design**: Modern dark theme with yellow accents
- **Responsive Layout**: Sidebar navigation with main content area
- **Dynamic Content**: Fetches data from Django backend API
- **Multiple Sections**:
  - About: Personal info, services, and skills
  - Resume: Education and work experience
  - Portfolio: Project showcase with filtering
  - Contact: Contact form with Google Maps integration

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Django backend running on http://localhost:8000

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Backend Integration

The frontend is configured to work with the Django backend API. Make sure your backend is running on `http://localhost:8000` and has the following endpoints:

- `GET /api/profiles/` - Profile information
- `GET /api/services/` - Services offered
- `GET /api/skills/` - Skills and technologies
- `GET /api/education/` - Education history
- `GET /api/experience/` - Work experience
- `GET /api/projects/` - Portfolio projects
- `POST /api/contact/` - Contact form submission

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx      # Left sidebar with profile and navigation
│   ├── About.jsx        # About section
│   ├── Resume.jsx       # Resume section
│   ├── Portfolio.jsx    # Portfolio section
│   └── Contact.jsx      # Contact section
├── services/
│   └── api.js          # API service functions
├── App.jsx             # Main app component
├── App.css             # Global styles
└── main.jsx            # Entry point
```

## Customization

### Styling
The app uses Tailwind CSS for styling. You can customize colors, spacing, and other design elements by modifying the Tailwind classes in the components.

### Content
All content is fetched from the Django backend. To update content, add data through the Django admin interface or API endpoints.

### Icons
The app uses Font Awesome icons. You can change icons by updating the `icon_class` field in your backend models.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technologies Used

- React 19
- Tailwind CSS 4
- Axios for API calls
- Font Awesome for icons
- Vite for build tooling