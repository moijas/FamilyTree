'use client'

import { useState } from 'react'
import { LoginForm } from './components/LoginForm.js'
import { SignupForm } from './components/SignupForm.js'
import { ForgotPasswordModal } from './components/ForgotPasswordModal.js'

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState('login')
  const [showForgotPassword, setShowForgotPassword] = useState(false)

  const handleForgotPassword = () => {
    setShowForgotPassword(true)
  }

  const handleCloseForgotPassword = () => {
    setShowForgotPassword(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Brand Section */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-2xl animate-float">
            <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2 animate-fade-in">Family Tree by Ijazz</h1>
          <p className="text-white/80 animate-fade-in-delay">Connect with your family history</p>
        </div>

        {/* Login/Signup Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20 animate-slide-up">
          <div className="flex mb-6 bg-white/20 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-300 ${
                activeTab === 'login'
                  ? 'bg-white text-purple-600 shadow-md'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-300 ${
                activeTab === 'signup'
                  ? 'bg-white text-purple-600 shadow-md'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Forms Container */}
          {activeTab === 'login' ? (
            <LoginForm onForgotPassword={handleForgotPassword} />
          ) : (
            <SignupForm isVisible={true} />
          )}

          {/* Social Login Options */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-white/30" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-transparent px-2 text-white/80">Or continue with</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button className="bg-white/20 border border-white/30 text-white hover:bg-white/30 py-2 px-4 rounded-lg transition-all duration-300 hover:scale-105">
                Google
              </button>
              <button className="bg-white/20 border border-white/30 text-white hover:bg-white/30 py-2 px-4 rounded-lg transition-all duration-300 hover:scale-105">
                Facebook
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-white/80 text-sm">
            By signing in, you agree to our{' '}
            <a href="#" className="underline hover:text-white transition-colors">Terms of Service</a>
            {' '}and{' '}
            <a href="#" className="underline hover:text-white transition-colors">Privacy Policy</a>
          </p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      <ForgotPasswordModal
        isVisible={showForgotPassword}
        onClose={handleCloseForgotPassword}
      />
    </div>
  )
}