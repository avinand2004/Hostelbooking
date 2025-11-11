import { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import { Eye, EyeOff, Loader2, Mail, Lock, User, UserPlus, Check } from 'lucide-react'
import { registerSchema } from '../../utils/validationSchemas'
import { useAuth } from '../../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

const StudentSignupForm = () => {
  const { register, isRegisterLoading, registerError } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const navigate = useNavigate()

  return (
    <Formik
      initialValues={{
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'student',
      }}
      validationSchema={registerSchema}
      onSubmit={async (values) => {
        const { confirmPassword, ...userData } = values
        await register(userData)
        navigate('/login')
      }}
    >
      {({ isSubmitting, values, errors, touched }) => {
        const isNameValid = values.name && !errors.name && touched.name
        const isEmailValid = values.email && !errors.email && touched.email
        const isPasswordValid = values.password && !errors.password && touched.password
        const isConfirmPasswordValid = values.confirmPassword && !errors.confirmPassword && touched.confirmPassword

        return (
          <Form className="space-y-3">
            {registerError && (
              <div className="bg-gradient-to-r from-red-500/20 to-rose-500/20 border border-red-400/30 text-red-200 px-3 py-2 rounded-xl text-xs backdrop-blur-sm">
                {registerError.response?.data?.message || 'Registration failed'}
              </div>
            )}

            {/* Full Name */}
            <div>
              <label htmlFor="name" className="block text-xs font-semibold text-white/90 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 text-cyan-300 w-4 h-4" />
                <Field
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Enter your full name"
                  className={`w-full pl-9 pr-9 py-2 border border-white/20 rounded-xl text-white placeholder-white/40 
                             focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 outline-none transition-all backdrop-blur-sm ${
                    values.name ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20' : 'bg-white/10'
                  }`}
                />
                {isNameValid && (
                  <Check className="absolute right-3 top-2.5 text-green-400 w-4 h-4" strokeWidth={3} />
                )}
              </div>
              <ErrorMessage name="name" component="div" className="text-cyan-300 text-xs mt-1" />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-white/90 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 text-cyan-300 w-4 h-4" />
                <Field
                  type="email"
                  name="email"
                  id="email"
                  placeholder="you@example.com"
                  className={`w-full pl-9 pr-9 py-2 border border-white/20 rounded-xl text-white placeholder-white/40 
                             focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 outline-none transition-all backdrop-blur-sm
                             [&:-webkit-autofill]:bg-cyan-500/20 [&:-webkit-autofill]:text-white
                             [&:-webkit-autofill]:[-webkit-text-fill-color:white]
                             [&:-webkit-autofill]:[-webkit-box-shadow:0_0_0px_1000px_rgba(6,182,212,0.2)_inset] ${
                    values.email ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20' : 'bg-white/10'
                  }`}
                />
                {isEmailValid && (
                  <Check className="absolute right-3 top-2.5 text-green-400 w-4 h-4" strokeWidth={3} />
                )}
              </div>
              <ErrorMessage name="email" component="div" className="text-cyan-300 text-xs mt-1" />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-xs font-semibold text-white/90 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 text-cyan-300 w-4 h-4" />
                <Field
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  id="password"
                  placeholder="Enter your password"
                  className={`w-full pl-9 pr-${isPasswordValid ? '16' : '9'} py-2 border border-white/20 rounded-xl text-white placeholder-white/40 
                             focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 outline-none transition-all backdrop-blur-sm
                             [&:-webkit-autofill]:bg-cyan-500/20 [&:-webkit-autofill]:text-white
                             [&:-webkit-autofill]:[-webkit-text-fill-color:white]
                             [&:-webkit-autofill]:[-webkit-box-shadow:0_0_0px_1000px_rgba(6,182,212,0.2)_inset] ${
                    values.password ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20' : 'bg-white/10'
                  }`}
                />
                {isPasswordValid && (
                  <Check className="absolute right-9 top-2.5 text-green-400 w-4 h-4" strokeWidth={3} />
                )}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-cyan-300 hover:text-cyan-200 transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <ErrorMessage name="password" component="div" className="text-cyan-300 text-xs mt-1" />
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-xs font-semibold text-white/90 mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 text-cyan-300 w-4 h-4" />
                <Field
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  id="confirmPassword"
                  placeholder="Confirm your password"
                  className={`w-full pl-9 pr-${isConfirmPasswordValid ? '16' : '9'} py-2 border border-white/20 rounded-xl text-white placeholder-white/40 
                             focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 outline-none transition-all backdrop-blur-sm
                             [&:-webkit-autofill]:bg-cyan-500/20 [&:-webkit-autofill]:text-white
                             [&:-webkit-autofill]:[-webkit-text-fill-color:white]
                             [&:-webkit-autofill]:[-webkit-box-shadow:0_0_0px_1000px_rgba(6,182,212,0.2)_inset] ${
                    values.confirmPassword ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20' : 'bg-white/10'
                  }`}
                />
                {isConfirmPasswordValid && (
                  <Check className="absolute right-9 top-2.5 text-green-400 w-4 h-4" strokeWidth={3} />
                )}
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-2.5 text-cyan-300 hover:text-cyan-200 transition-colors"
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <ErrorMessage name="confirmPassword" component="div" className="text-cyan-300 text-xs mt-1" />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || isRegisterLoading}
              className="w-full flex justify-center items-center bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 
                         text-white font-bold py-2.5 px-4 rounded-xl hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:scale-[1.02]
                         transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed mt-4 relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center">
                {isRegisterLoading ? (
                  <>
                    <Loader2 className="animate-spin mr-2 h-4 w-4" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    <UserPlus className="mr-2 w-4 h-4" />
                    Create Student Account
                  </>
                )}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </button>
          </Form>
        )
      }}
    </Formik>
  )
}

export default StudentSignupForm
