import React, { useState } from 'react'

export function ForgotPasswordModal({ isVisible, onClose }) {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Forgot password form submitted:', email)
    // Add your forgot password logic here
    alert('Password reset link sent to your email!')
    onClose()
  }

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div
      className={`fixed inset-0 bg-black/50 ${isVisible ? 'flex' : 'hidden'} items-center justify-center z-50`}
      onClick={handleBackdropClick}
    >
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-8 rounded-2xl max-w-md w-full mx-4 animate-modal shadow-2xl border border-white/20 relative">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Reset Password</h2>
          <p className="text-white/80">Enter your email address and we'll send you a link to reset your password.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <svg className="absolute left-3 top-3 h-5 w-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-white text-purple-600 hover:bg-white/90 font-semibold py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 transform"
          >
            Send Reset Link
          </button>
        </form>

        <div className="text-center mt-4">
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white text-sm underline transition-colors"
          >
            Back to Login
          </button>
        </div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}