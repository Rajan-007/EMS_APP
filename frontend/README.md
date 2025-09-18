# EMS Frontend

A modern, responsive React frontend for the Employee Management System (EMS).

## Features

### 🏢 Multi-Tenant Architecture
- Secure tenant registration and login
- Organization-specific dashboards
- Isolated data per tenant

### 📋 Comprehensive Onboarding
- Step-by-step setup wizard
- Organization profile completion
- Logo upload and branding
- Department configuration
- System preferences

### 👥 Employee Management
- Complete employee profiles
- Department and role management
- Advanced search and filtering
- Bulk operations and CSV export
- Employee status tracking

### 🎨 Modern UI/UX
- Clean, responsive design
- Dark/light mode support
- Mobile-first approach
- Intuitive navigation
- Real-time notifications

## Technology Stack

- **Framework**: React 18
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **HTTP Client**: Axios
- **State Management**: Context API + useReducer

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn
- Backend API running on port 5000

### Installation

1. **Clone and navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

### Environment Variables

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Project Structure

```
frontend/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── LoadingSpinner.js
│   │   └── ProtectedRoute.js
│   ├── contexts/           # React contexts
│   │   └── AuthContext.js
│   ├── pages/              # Page components
│   │   ├── LandingPage.js
│   │   ├── LoginPage.js
│   │   ├── RegisterPage.js
│   │   ├── Dashboard.js
│   │   ├── OnboardingWizard.js
│   │   ├── OrganizationProfile.js
│   │   └── EmployeeManagement.js
│   ├── services/           # API services
│   │   └── api.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

## Key Components

### Authentication Flow
- **LandingPage**: Marketing page with features overview
- **RegisterPage**: Multi-step tenant registration
- **LoginPage**: Admin login with validation
- **AuthContext**: Centralized auth state management

### Dashboard & Management
- **Dashboard**: Overview with stats and quick actions
- **OnboardingWizard**: Guided setup for new tenants
- **OrganizationProfile**: Company information management
- **EmployeeManagement**: Full CRUD for employees

### UI Components
- **ProtectedRoute**: Route guards for authenticated users
- **LoadingSpinner**: Consistent loading states
- Custom form components with validation

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## New Tenant Flow

1. **Landing Page** - Overview of EMS features
2. **Registration** - Two-step process:
   - Admin account creation
   - Organization information
3. **Authentication** - Secure JWT-based login
4. **Onboarding Wizard** - Guided setup:
   - Welcome and overview
   - Organization profile completion
   - Logo upload
   - Department setup
   - System preferences
5. **Dashboard** - Full access to EMS features

## API Integration

The frontend integrates with the backend API through:

- **Authentication**: POST `/auth/register`, `/auth/login`
- **Organizations**: GET/PUT `/organizations/me`
- **Employees**: Full CRUD operations
- **Auto-token handling**: Axios interceptors
- **Error handling**: Centralized error management

## Responsive Design

- **Mobile-first**: Optimized for all screen sizes
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch-friendly**: Large tap targets on mobile
- **Progressive enhancement**: Works on all modern browsers

## Performance Optimizations

- **Code splitting**: Lazy loading of routes
- **Image optimization**: Responsive images with lazy loading
- **Bundle optimization**: Tree shaking and minification
- **Caching**: Service worker for offline functionality

## Customization

### Theme Colors
Edit `tailwind.config.js` to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom primary colors
      }
    }
  }
}
```

### Adding New Pages
1. Create component in `src/pages/`
2. Add route in `App.js`
3. Update navigation as needed

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Static Hosting
The build folder can be deployed to any static hosting service:
- Netlify
- Vercel
- AWS S3 + CloudFront
- GitHub Pages

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Follow the existing code structure
2. Use TypeScript for new components (optional)
3. Ensure responsive design
4. Add proper error handling
5. Include loading states
6. Write meaningful commit messages

## License

This project is part of the EMS (Employee Management System) and follows the same license terms.
