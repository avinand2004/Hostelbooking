import { useState, useEffect } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import { Eye, EyeOff, Loader2, Mail, Lock, LogIn, Check } from 'lucide-react'
import { loginSchema } from '../../utils/validationSchemas'
import { useAuth } from '../../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

const LoginForm = () => {
  const { login, isLoginLoading, loginError } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [rememberedEmail, setRememberedEmail] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const savedEmail = localStorage.getItem('rememberedEmail')
    if (savedEmail) setRememberedEmail(savedEmail)
  }, [])

  return (
    <Formik
      initialValues={{
        email: rememberedEmail || '',
        password: '',
        rememberMe: !!rememberedEmail,
      }}
      validationSchema={loginSchema}
      onSubmit={async (values) => {
        try {
          await login(values)
          if (values.rememberMe) localStorage.setItem('rememberedEmail', values.email)
          else localStorage.removeItem('rememberedEmail')
          navigate('/dashboard')
        } catch (error) {
          // Error is handled by useAuth hook
        }
      }}
    >
      {({ isSubmitting, values, setFieldValue, errors, touched }) => {
        // Check if email is valid (no errors and has been touched)
        const isEmailValidNow = values.email && !errors.email && touched.email
        // Check if password is valid (no errors and has been touched)
        const isPasswordValidNow = values.password && !errors.password && touched.password

        return (
          <Form className="space-y-3">
            {loginError && (
              <div className="bg-gradient-to-r from-red-500/20 to-rose-500/20 border border-red-400/30 text-red-200 px-3 py-2 rounded-xl text-xs backdrop-blur-sm">
                {loginError.response?.data?.message || 'Login failed'}
              </div>
            )}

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
                {isEmailValidNow && (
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
                  className={`w-full pl-9 pr-${isPasswordValidNow ? '16' : '9'} py-2 border border-white/20 rounded-xl text-white placeholder-white/40 
                             focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 outline-none transition-all backdrop-blur-sm
                             [&:-webkit-autofill]:bg-cyan-500/20 [&:-webkit-autofill]:text-white
                             [&:-webkit-autofill]:[-webkit-text-fill-color:white]
                             [&:-webkit-autofill]:[-webkit-box-shadow:0_0_0px_1000px_rgba(6,182,212,0.2)_inset] ${
                    values.password ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20' : 'bg-white/10'
                  }`}
                />
                {isPasswordValidNow && (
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

            {/* Remember Me + Forgot */}
            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => setFieldValue('rememberMe', !values.rememberMe)}
                className={`flex items-center transition-all ${
                  values.rememberMe ? 'text-cyan-400' : 'text-white/80 hover:text-cyan-300'
                }`}
              >
                {values.rememberMe && <Check className="w-3.5 h-3.5 mr-1" strokeWidth={3} />}
                Remember Me
              </button>
              <a href="#" className="text-cyan-300 hover:text-cyan-200 transition-all">
                Forgot Password?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || isLoginLoading}
              className="w-full flex justify-center items-center bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 
                         text-white font-bold py-2.5 px-4 rounded-xl hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:scale-[1.02]
                         transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed mt-4 relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center">
                {isLoginLoading ? (
                  <>
                    <Loader2 className="animate-spin mr-2 h-4 w-4" />
                    Logging in...
                  </>
                ) : (
                  <>
                    <LogIn className="mr-2 w-4 h-4" />
                    Login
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

export default LoginForm
