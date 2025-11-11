import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GraduationCap, Building2, ArrowRight, Home } from 'lucide-react'

const RoleSelectionPage = () => {
  const navigate = useNavigate()

  return (
    <div className="relative min-h-screen lg:h-screen flex items-center justify-center bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-950 p-3 sm:p-4 py-6 lg:py-4 overflow-y-auto lg:overflow-hidden scrollbar-hide">
      {/* Animated Orbs */}
      <motion.div className="absolute -top-40 -left-40 w-64 h-64 sm:w-96 sm:h-96 bg-cyan-400/30 rounded-full blur-3xl" animate={{ y: [0, 50, 0], scale: [1, 1.1, 1] }} transition={{ duration: 10, repeat: Infinity }} />
      <motion.div className="absolute -bottom-40 -right-40 w-64 h-64 sm:w-96 sm:h-96 bg-pink-400/30 rounded-full blur-3xl" animate={{ y: [0, -50, 0], scale: [1, 1.2, 1] }} transition={{ duration: 12, repeat: Infinity }} />

      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="relative z-10 w-full max-w-2xl bg-white/10 backdrop-blur-xl rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 border border-white/20 my-auto">
        <div className="text-center mb-4 sm:mb-5">
          <Home className="w-8 h-8 sm:w-10 sm:h-10 mx-auto text-white mb-2" />
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black mb-2">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Welcome to</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-orange-400">Hostel Finder</span>
          </h1>
          <p className="text-white/80 text-xs sm:text-sm">Choose your role to get started</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-5">
          {/* Student Card */}
          <motion.button whileHover={{ scale: 1.02, y: -3 }} whileTap={{ scale: 0.98 }} onClick={() => navigate('/register/student')} className="group flex flex-col items-center p-4 sm:p-5 rounded-lg sm:rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border-2 border-white/20 hover:border-cyan-400/50 transition-all shadow-lg hover:shadow-cyan-400/30">
            <div className="mb-2 sm:mb-3 p-2.5 sm:p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
              <GraduationCap className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">I'm a Student</h3>
            <p className="text-white/70 text-xs text-center mb-2">Find your perfect hostel</p>
            <div className="flex items-center gap-1 text-cyan-400 text-xs font-semibold">
              <span>Get Started</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.button>

          {/* Owner Card */}
          <motion.button whileHover={{ scale: 1.02, y: -3 }} whileTap={{ scale: 0.98 }} onClick={() => navigate('/register/owner')} className="group flex flex-col items-center p-4 sm:p-5 rounded-lg sm:rounded-xl bg-gradient-to-br from-pink-500/20 to-rose-600/20 border-2 border-white/20 hover:border-pink-400/50 transition-all shadow-lg hover:shadow-pink-400/30">
            <div className="mb-2 sm:mb-3 p-2.5 sm:p-3 bg-gradient-to-br from-pink-500 to-rose-600 rounded-lg">
              <Building2 className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-1 group-hover:text-pink-400 transition-colors">I'm an Owner</h3>
            <p className="text-white/70 text-xs text-center mb-2">List and manage properties</p>
            <div className="flex items-center gap-1 text-pink-400 text-xs font-semibold">
              <span>Get Started</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.button>
        </div>

        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-1 sm:gap-2 bg-white/10 border border-white/20 rounded-full px-3 sm:px-4 py-2">
            <span className="text-white/80 text-xs sm:text-sm">Already have an account?</span>
            <button onClick={() => navigate('/login')} className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-pink-400 hover:to-rose-500 transition-all text-xs sm:text-sm">
              Sign in →
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default RoleSelectionPage
