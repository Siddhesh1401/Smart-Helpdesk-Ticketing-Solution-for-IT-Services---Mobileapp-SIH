# 🎯 Sahyog - Smart Helpdesk Ticketing Solution for IT Services (Mobile App)

[![SIH 2024](https://img.shields.io/badge/SIH-2024-blue)](https://sih.gov.in/)
[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.4.2-646CFF?logo=vite)](https://vitejs.dev/)

## 📱 Overview

**Sahyog** is a comprehensive mobile application designed for Smart Helpdesk Ticketing Solution for IT Services, developed as part of Smart India Hackathon (SIH) 2024. The app provides an intuitive and efficient way for employees to raise, track, and manage IT support tickets while offering administrators powerful tools for ticket management and system monitoring.

## ✨ Features

### 🔐 Authentication System
- **Login Screen** - Secure email/password authentication
- **Sign Up** - Complete user registration with employee details
- **Forgot Password** - Email-based password recovery system
- **Role-based Access** - Different views for employees, IT staff, and administrators

### 📋 Ticket Management
- **Raise Tickets** - Interactive chatbot for easy ticket creation
- **Track Progress** - Real-time ticket status updates
- **Priority System** - Automatic priority assignment based on issue type
- **Ticket Details** - Comprehensive view with attachments and comments
- **History Tracking** - Complete audit trail of ticket activities

### 🤖 AI-Powered Chatbot
- **Natural Language Processing** - Intelligent issue categorization
- **Solution Suggestions** - Automated resolution recommendations
- **Knowledge Base Integration** - Access to common solutions
- **Escalation Management** - Automatic routing to appropriate teams

### 📊 Dashboard Features
- **Quick Stats** - Active tickets, resolved today, pending review
- **Recent Activity** - Latest ticket updates and resolutions
- **Quick Actions** - Common IT requests (password reset, VPN issues)
- **Notifications** - Real-time alerts and updates

### 📱 Mobile-First Design
- **Responsive Layout** - Optimized for mobile devices
- **Offline Support** - Basic functionality without internet
- **Push Notifications** - Instant updates on ticket status
- **Intuitive Navigation** - Easy-to-use bottom navigation

## 🛠️ Technology Stack

- **Frontend Framework**: React 18.3.1 with TypeScript
- **Styling**: Tailwind CSS for responsive design
- **Build Tool**: Vite for fast development and building
- **Icons**: Lucide React for consistent iconography
- **State Management**: React Hooks and Context API
- **Backend Integration**: Supabase (configured for future use)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Siddhesh1401/Smart-Helpdesk-Ticketing-Solution-for-IT-Services---Mobileapp-SIH.git
   cd Smart-Helpdesk-Ticketing-Solution-for-IT-Services---Mobileapp-SIH
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── mobile/
│   │   ├── LoginScreen.tsx         # Authentication login
│   │   ├── SignupScreen.tsx        # User registration
│   │   ├── ForgotPasswordScreen.tsx # Password recovery
│   │   ├── DashboardScreen.tsx     # Main dashboard
│   │   ├── ChatbotScreen.tsx       # AI chatbot interface
│   │   ├── TicketListScreen.tsx    # Ticket management
│   │   ├── TicketDetailScreen.tsx  # Individual ticket view
│   │   ├── NotificationsScreen.tsx # Notifications center
│   │   └── BottomNavigation.tsx    # Navigation component
│   └── [other components...]
├── types.ts                        # TypeScript type definitions
├── App.tsx                         # Main application component
└── main.tsx                        # Application entry point
```

## 🎨 Design System

### Color Palette
- **Primary**: `#0B3B66` (Dark Blue) - Main brand color
- **Accent**: `#C1440E` (Orange) - Action buttons and highlights
- **Success**: `#2A9D8F` (Teal) - Success states and completed actions
- **Gray Scale**: Various shades for text and backgrounds

### Typography
- **Font Family**: Inter (system fallback: system-ui, sans-serif)
- **Font Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Components
- **Cards**: Rounded corners (12px-24px) with subtle shadows
- **Buttons**: Rounded (12px) with hover states and loading animations
- **Forms**: Clean inputs with focus states and validation
- **Navigation**: Bottom tab bar for mobile-first experience

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Tailwind Configuration
The project uses a custom Tailwind configuration with:
- Extended color palette
- Custom animations
- Mobile-first responsive breakpoints
- Safe area handling for mobile devices

## 📱 Mobile Features

- **Progressive Web App (PWA)** ready
- **Touch-friendly** interface with proper spacing
- **Swipe gestures** for navigation
- **Responsive design** across all device sizes
- **Performance optimized** for mobile networks

## 🧪 Testing

```bash
# Run type checking
npm run typecheck

# Run linting
npm run lint

# Build and test
npm run build
```

## 📈 Performance

- **Fast Loading**: Vite-powered development and building
- **Code Splitting**: Lazy loading for optimal bundle size
- **Optimized Assets**: Compressed images and fonts
- **Caching Strategy**: Service worker for offline capabilities

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is developed for Smart India Hackathon 2024.

## 👥 Team

- **Project Lead**: [Siddhesh]
- **Developer**: [Your Team Members]
- **Design**: [UI/UX Team Members]

## 📞 Support

For support and queries:
- Create an issue in this repository
- Contact the development team
- Check the documentation in `/docs` folder

## 🎯 Roadmap

- [ ] Backend integration with Supabase
- [ ] Real-time notifications
- [ ] File upload functionality
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] Offline synchronization

---

**Built with ❤️ for Smart India Hackathon 2024**

*Empowering organizations with intelligent IT support solutions*