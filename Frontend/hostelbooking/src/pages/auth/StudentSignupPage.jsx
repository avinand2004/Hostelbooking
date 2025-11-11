import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GraduationCap, Shield } from 'lucide-react'
import StudentSignupForm from '../../components/forms/StudentSignupForm'

const StudentSignupPage = () => {
  return (
    <div className="relative min-h-screen lg:h-screen flex items-center justify-center bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-950 p-3 sm:p-4 py-6 lg:py-4 overflow-y-auto lg:overflow-hidden scrollbar-hide">
      <motion.div className="absolute -top-40 -left-40 w-64 sm:w-96 h-64 sm:h-96 bg-cyan-400/30 rounded-full blur-3xl" animate={{ y: [0, 50, 0], scale: [1, 1.1, 1] }} transition={{ duration: 10, repeat: Infinity }} />
      <motion.div className="absolute -bottom-40 -right-40 w-64 sm:w-96 h-64 sm:h-96 bg-pink-400/30 rounded-full blur-3xl" animate={{ y: [0, -50, 0], scale: [1, 1.2, 1] }} transition={{ duration: 12, repeat: Infinity }} />

      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-xl rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-5 border border-white/20 my-auto">
        <div className="text-center mb-3">
          <div className="flex justify-center mb-2">
            <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
              <GraduationCap className="text-white w-6 h-6" />
            </div>
          </div>
          <h2 className="text-xl font-bold mb-1 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Join as Student</h2>
          <p className="text-white/80 text-xs">Find your perfect hostel</p>
        </div>

        <StudentSignupForm />

        <div className="mt-3 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-1 sm:gap-2 bg-white/10 border border-white/20 rounded-full px-3 py-1.5">
            <span className="text-white/80 text-xs">Already have an account?</span>
            <Link to="/login" className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-pink-400 hover:to-rose-500 transition-all text-xs">Sign in →</Link>
          </div>
        </div>

        <div className="flex justify-center mt-2">
          <div className="flex items-center gap-1.5 text-white/60 text-xs">
            <Shield className="w-3 h-3 text-green-400" />
            <span>Secure Registration</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default StudentSignupPage
