import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Github, Mail, ArrowRight } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'

export default function AuthModal() {
  const { showAuthModal, setShowAuthModal, login } = useAuth()
  const [mode, setMode] = useState('login') // login or signup

  if (!showAuthModal) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-surface-2"
        >
          {/* Close Button */}
          <button
            onClick={() => setShowAuthModal(false)}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-surface-2 text-ink-muted transition-colors z-10"
          >
            <X size={18} />
          </button>

          {/* Header */}
          <div className="p-8 pb-6 text-center border-b border-surface-2 bg-surface-1/50">
            <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
              <span className="text-white font-display font-bold text-xl">D</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-ink mb-2">
              {mode === 'login' ? 'Welcome back' : 'Join DevFlow'}
            </h2>
            <p className="text-sm text-ink-muted">
              {mode === 'login' 
                ? 'Sign in to interact with projects and the community.' 
                : 'Create an account to start sharing your work.'}
            </p>
          </div>

          {/* Body */}
          <div className="p-8">
            <div className="space-y-3 mb-6">
              <button 
                onClick={login}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white border border-surface-3 rounded-xl text-sm font-semibold hover:bg-surface-1 transition-colors"
              >
                <Github size={18} />
                Continue with GitHub
              </button>
              <button 
                onClick={login}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white border border-surface-3 rounded-xl text-sm font-semibold hover:bg-surface-1 transition-colors"
              >
                <Mail size={18} className="text-red-500" />
                Continue with Google
              </button>
            </div>

            <div className="relative flex items-center py-2 mb-6">
              <div className="flex-grow border-t border-surface-2"></div>
              <span className="flex-shrink-0 mx-4 text-xs text-ink-subtle uppercase font-semibold">Or use email</span>
              <div className="flex-grow border-t border-surface-2"></div>
            </div>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); login(); }}>
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1.5">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-4 py-2.5 bg-surface-1 border border-surface-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5"
                  />
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">Email Address</label>
                <input 
                  type="email" 
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 bg-surface-1 border border-surface-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">Password</label>
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 bg-surface-1 border border-surface-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5"
                />
              </div>
              
              <button 
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 mt-2 bg-black text-white rounded-xl text-sm font-bold hover:bg-gray-800 transition-colors shadow-md"
              >
                {mode === 'login' ? 'Sign In' : 'Create Account'}
                <ArrowRight size={16} />
              </button>
            </form>

            {/* Footer */}
            <div className="mt-6 text-center text-sm">
              <span className="text-ink-muted">
                {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
              </span>
              <button 
                onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                className="font-semibold text-ink hover:underline"
              >
                {mode === 'login' ? 'Sign up' : 'Sign in'}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
