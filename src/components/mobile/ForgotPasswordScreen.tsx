import React, { useState } from 'react';
import { ArrowLeft, Mail, CheckCircle } from 'lucide-react';
import { Screen } from '../../App';

interface ForgotPasswordScreenProps {
  onNavigate: (screen: Screen) => void;
}

function ForgotPasswordScreen({ onNavigate }: ForgotPasswordScreenProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate reset password API call
    setTimeout(() => {
      setIsLoading(false);
      setIsEmailSent(true);
    }, 1500);
  };

  const handleBackToLogin = () => {
    setIsEmailSent(false);
    onNavigate('login');
  };

  if (isEmailSent) {
    return (
      <div className="flex flex-col h-full bg-white">
        {/* Header */}
        <div className="bg-primary text-white p-4 pb-8">
          <div className="flex items-center mb-6">
            <button
              onClick={handleBackToLogin}
              className="p-2 mr-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex-1 text-center">
              <h1 className="text-xl font-bold">Sahyog</h1>
              <p className="text-blue-100 text-sm">IT Support Portal</p>
            </div>
          </div>
        </div>

        {/* Success Content */}
        <div className="flex-1 p-6 -mt-4 flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 text-center max-w-sm w-full">
            <div className="w-16 h-16 bg-success bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-success" />
            </div>
            
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Email Sent!</h2>
            
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              We've sent a password reset link to{' '}
              <span className="font-medium text-gray-900">{email}</span>
            </p>
            
            <p className="text-gray-500 text-xs mb-8">
              Please check your email and follow the instructions to reset your password. 
              The link will expire in 24 hours.
            </p>

            <button
              onClick={handleBackToLogin}
              className="w-full bg-primary text-white py-3 rounded-xl font-medium hover:bg-primary-dark transition-colors"
            >
              Back to Sign In
            </button>

            <button
              onClick={() => setIsEmailSent(false)}
              className="w-full mt-3 text-gray-600 py-2 text-sm hover:text-gray-800 transition-colors"
            >
              Try different email
            </button>
          </div>
        </div>

        {/* Sahyog Branding */}
        <div className="p-6 text-center">
          <div className="flex items-center justify-center space-x-2 text-gray-400">
            <div className="w-8 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
            <span className="text-xs font-medium">Powered by Sahyog</span>
            <div className="w-8 h-1 bg-gradient-to-r from-accent to-primary rounded-full"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="bg-primary text-white p-4 pb-8">
        <div className="flex items-center mb-6">
          <button
            onClick={() => onNavigate('login')}
            className="p-2 mr-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 text-center">
            <h1 className="text-xl font-bold">Reset Password</h1>
            <p className="text-blue-100 text-sm">Sahyog IT Support</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 -mt-4 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 w-full max-w-sm">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Forgot your password?</h2>
            <p className="text-gray-600 text-sm">
              Enter your email address and we'll send you a link to reset your password.
            </p>
          </div>

          <form onSubmit={handleResetPassword} className="space-y-5">
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-colors"
                placeholder="Enter your email"
                required
              />
            </div>

            {/* Reset Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-white py-3 rounded-xl font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Sending Reset Link...</span>
                </div>
              ) : (
                'Send Reset Link'
              )}
            </button>
          </form>

          {/* Back to Login */}
          <div className="mt-6 text-center">
            <button
              onClick={() => onNavigate('login')}
              className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
            >
              Remember your password? <span className="text-primary font-medium">Sign In</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sahyog Branding */}
      <div className="p-6 text-center">
        <div className="flex items-center justify-center space-x-2 text-gray-400">
          <div className="w-8 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
          <span className="text-xs font-medium">Powered by Sahyog</span>
          <div className="w-8 h-1 bg-gradient-to-r from-accent to-primary rounded-full"></div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPasswordScreen;