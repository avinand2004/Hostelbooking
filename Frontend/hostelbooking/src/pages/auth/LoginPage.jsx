import { Link } from 'react-router-dom'
import LoginForm from '../../components/forms/LoginForm'
import { motion } from 'framer-motion'
import { Shield, Sparkles, ArrowRight } from 'lucide-react'

const LoginPage = () => {
  return (
    <div className="relative min-h-screen lg:h-screen flex items-center justify-center bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-950 p-3 sm:p-4 py-6 lg:py-4 overflow-y-auto lg:overflow-hidden scrollbar-hide">
      <motion.div className="absolute -top-40 -left-40 w-64 sm:w-96 h-64 sm:h-96 bg-cyan-400/30 rounded-full blur-3xl" animate={{ y: [0, 50, 0], scale: [1, 1.1, 1] }} transition={{ duration: 10, repeat: Infinity }} />
      <motion.div className="absolute -bottom-40 -right-40 w-64 sm:w-96 h-64 sm:h-96 bg-pink-400/30 rounded-full blur-3xl" animate={{ y: [0, -50, 0], scale: [1, 1.2, 1] }} transition={{ duration: 12, repeat: Infinity }} />

      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-xl rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-5 border border-white/20 my-auto">
        <div className="text-center mb-3">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }} className="inline-flex mb-2">
            <div className="relative p-2.5 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full">
              <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
          </motion.div>
          <h1 className="text-2xl sm:text-3xl font-black mb-1 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
            Welcome Back
          </h1>
          <p className="text-white/80 text-xs">
            Sign in to <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-orange-400">Hostel Finder</span>
          </p>
        </div>

        <LoginForm />

        <div className="relative my-3">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/20"></div>
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="px-2 text-white/60">New here?</span>
          </div>
        </div>

        <Link to="/register" className="group w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border-2 border-white/30 text-white font-semibold text-sm hover:border-cyan-400/50 hover:bg-white/5 transition-all">
          <span>Create Account</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>

        <div className="flex items-center justify-center gap-1.5 mt-3 text-white/60 text-xs">
          <Sparkles className="w-3 h-3 text-green-400" />
          <span>Secure Login</span>
        </div>
      </motion.div>
    </div>
  )
}

export default LoginPage
