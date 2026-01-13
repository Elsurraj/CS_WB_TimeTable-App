# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Commands

### Development
- `npm start` - Start development server at http://localhost:3000
- `npm run build` - Build production bundle to `/build` folder
- `npm test` - Run tests in watch mode
- `npm run eject` - Eject from Create React App (one-way operation)

### Testing
- `npm test -- --coverage` - Run tests with coverage report
- `npm test -- --watchAll=false` - Run tests once without watch mode

### Deployment
The project includes `gh-pages` as a dev dependency for GitHub Pages deployment.

## Architecture

### Core Structure
This is a React application built with Create React App focused on university timetable generation and management.

**Key Application Flow:**
1. **Authentication Layer** - Uses React Context (`AuthContext`) with localStorage persistence
2. **Session Management** - 7-minute inactivity timeout with modal warnings
3. **Route Protection** - All timetable features require authentication
4. **Level-based Navigation** - Form submission routes users to level-specific timetable pages (100L-500L)

### Authentication System
- **Context:** `src/Context/AuthContext.jsx` - Manages global auth state
- **Protection:** `src/Components/ProtectedRoutes/ProtectedRoutes.jsx` - HOC for route protection  
- **Session Timeout:** `src/Components/SessionTimeoutModal/SessionTimeoutModal.jsx` - Auto-logout after inactivity
- **Persistence:** Uses localStorage to maintain login state across browser sessions

### Routing Structure
- **Public Routes:** `/home`, `/register` (login page)
- **Protected Routes:** All timetable-related pages require authentication
- **Level Pages:** `/oneHL` through `/fiveHL` for different academic levels (100L-500L)
- **Admin:** `/adminpanel` for administrative functions

### Component Architecture
- **Layout Component:** `src/Components/Layout/Layout.jsx` - Main app wrapper with session monitoring
- **Route Management:** `src/Components/routes/Routers.jsx` - Centralized route definitions
- **Conditional Rendering:** Header/Footer persist across all routes
- **Form-driven Navigation:** `GenerateTT` component routes based on form selections

### Timetable System
- **Generation Logic:** Form validation ensures only Computer Science students from Computing faculty can generate timetables
- **Level-specific Pages:** Each academic level (100L-500L) has dedicated timetable components
- **PDF Export:** Uses `html2pdf.js` library for downloading timetables as PDF files
- **Static Data:** Timetables appear to contain hardcoded schedule data

### Styling Approach
- **CSS Framework:** Bootstrap 5 + Reactstrap components
- **Icons:** RemixIcon library
- **Custom Styles:** Component-specific CSS files in `/src/styles/`
- **Additional:** Tachyons utility CSS library

### State Management
- **Authentication:** React Context with localStorage persistence
- **Form State:** Local component state using React hooks
- **No External State Library:** Uses built-in React state management patterns

### Key Dependencies
- **UI:** React 18, Bootstrap 5, Reactstrap
- **Routing:** React Router DOM v6
- **PDF Generation:** html2pdf.js
- **Styling:** RemixIcon, Tachyons
- **Pagination:** react-paginate (though usage unclear from current codebase)

## Project-specific Notes

### Faculty/Department Restrictions
The timetable generation is specifically restricted to:
- Faculty: "Computing"  
- Department: "Computer Science"
- Other selections will show validation errors

### Session Timeout Implementation
The app implements a sophisticated session timeout system that:
- Monitors user activity (mouse, keyboard, scroll, click events)
- Shows warning modal after 7 minutes of inactivity
- Only applies to authenticated users
- Automatically logs out and redirects inactive users

### File Structure Patterns
- Components organized in individual folders with descriptive names
- Each major component has its own directory under `/src/Components/`
- Pages are flat files in `/src/pages/`
- Styles are centralized in `/src/styles/` with component-specific files
- Assets stored in `/src/assest/` (note the typo in directory name)

When working with this codebase, be aware of the authentication-first approach where most functionality requires login, and the form-driven navigation system that routes users based on their academic level selection.
