# Sahyog Mobile App - Authentication Features

## Overview
The Sahyog mobile app now includes a complete authentication system with the following screens:

### Authentication Screens

1. **Login Screen** - Users can sign in with email and password
2. **Sign Up Screen** - New users can create an account with:
   - Full Name
   - Email Address
   - Employee ID
   - Department selection
   - Password with confirmation
3. **Forgot Password Screen** - Users can reset their password via email

### Features

#### Login Screen
- Email and password input fields
- Password visibility toggle
- "Forgot Password?" link
- "Sign Up" navigation link
- Sahyog branding
- Loading states with animations

#### Sign Up Screen
- Comprehensive form with validation
- Department dropdown with predefined options
- Password confirmation matching
- Navigation back to login
- Employee ID field for company integration

#### Forgot Password Screen
- Email input for password reset
- Two-step process:
  1. Enter email address
  2. Confirmation screen showing email sent
- Option to try different email
- Navigation back to login

### Design Consistency
- Maintains the same mobile dimensions as dashboard (max-width: 384px)
- Uses consistent color scheme:
  - Primary: #0B3B66 (dark blue)
  - Accent: #C1440E (orange)
  - Success: #2A9D8F (teal)
- Rounded corners and modern card-based design
- Sahyog branding elements throughout

### Navigation Flow
```
Login → Dashboard (on successful login)
Login → Sign Up → Dashboard (on successful signup)
Login → Forgot Password → Login (after email sent)
Dashboard → Login (on logout)
```

### Technical Implementation
- TypeScript React components
- Tailwind CSS for styling
- Form validation and loading states
- Responsive mobile-first design
- State management for authentication flow

### Usage
1. Start with Login screen
2. New users can create account via Sign Up
3. Forgot password flow for password recovery
4. Logout button in dashboard header
5. Authentication state persists during session

### Development
The app starts on the Login screen and requires authentication to access the main application features. The authentication is currently simulated (no backend integration) but the UI and flow are production-ready.

To run the application:
```bash
npm install
npm run dev
```

Open your browser to the displayed localhost URL (typically http://localhost:5173 or the next available port).