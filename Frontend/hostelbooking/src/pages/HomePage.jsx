import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import {
  Search,
  Shield,
  Clock,
  CreditCard,
  Star,
  ArrowRight,
  MapPin,
  Users,
  Home,
  CheckCircle,
  Zap,
  Heart,
  Award,
  TrendingUp,
  Sparkles,
  Menu,
  X
} from 'lucide-react'
import Logo from '../components/Logo'

const HomePage = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const features = [
    { icon: Search, title: 'Smart Search', description: 'Find your perfect hostel with advanced filters.', color: 'from-blue-500 to-cyan-500' },
    { icon: Shield, title: 'Verified & Safe', description: 'Every hostel is personally verified.', color: 'from-green-500 to-emerald-500' },
    { icon: Zap, title: 'Instant Booking', description: 'Book your room in seconds.', color: 'from-yellow-500 to-orange-500' },
    { icon: Heart, title: 'Community First', description: 'Join a vibrant community of students.', color: 'from-pink-500 to-rose-500' }
  ]

  const testimonials = [
    { name: 'Priya Sharma', role: 'Engineering Student', content: 'Found my dream hostel in just 10 minutes! 🏠', rating: 5, avatar: 'PS', color: 'from-pink-500 to-rose-500' },
    { name: 'Rajesh Kumar', role: 'Hostel Owner', content: 'This platform transformed my business! 📈', rating: 5, avatar: 'RK', color: 'from-blue-500 to-indigo-500' }
  ]

  const stats = [
    { number: '2,500+', label: 'Verified Hostels', icon: Home, color: 'text-blue-400' },
    { number: '50,000+', label: 'Happy Students', icon: Users, color: 'text-green-400' },
    { number: '100+', label: 'Cities', icon: MapPin, color: 'text-purple-400' },
    { number: '4.9/5', label: 'Rating', icon: Award, color: 'text-yellow-400' }
  ]

  const benefits = [
    { icon: CheckCircle, text: 'Zero Brokerage' },
    { icon: Shield, text: 'Verified Listings' },
    { icon: TrendingUp, text: 'Best Price' },
    { icon: Sparkles, text: 'Premium Amenities' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-950 text-white overflow-x-hidden scrollbar-hide relative">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-cyan-400/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-pink-400/30 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-slate-900/90 via-purple-900/90 to-slate-900/90 backdrop-blur-xl border-b border-white/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="flex justify-between items-center h-12 sm:h-14">
            <Logo size="sm" showText={true} />
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2">
              <Link
                to="/login"
                className="text-gray-300 hover:text-white transition-all duration-300 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-white/10"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="relative bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white px-4 py-1.5 rounded-lg text-xs font-semibold hover:shadow-lg transition-all duration-300 overflow-hidden group"
              >
                <span className="relative z-10">Get Started</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-3 space-y-2">
              <Link
                to="/login"
                className="block text-gray-300 hover:text-white transition-all duration-300 text-xs font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-1.5 rounded-lg text-xs font-medium text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 md:py-24 flex items-center justify-center overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-blue-400/30 rounded-full px-4 py-2 mb-6 animate-bounce">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-medium text-blue-200">India's #1 Student Housing Platform</span>
              <Sparkles className="w-4 h-4 text-yellow-400" />
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 sm:mb-6 leading-tight px-2">
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent animate-gradient">
                Find Your
              </span>
              <span className="block bg-gradient-to-r from-pink-400 via-rose-400 to-orange-400 bg-clip-text text-transparent animate-gradient" style={{ animationDelay: '0.5s' }}>
                Dream Hostel
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed px-4">
              Discover premium student accommodations with{' '}
              <span className="text-blue-400 font-semibold">AI-powered matching</span>,{' '}
              <span className="text-green-400 font-semibold">verified safety</span>, and{' '}
              <span className="text-purple-400 font-semibold">instant booking</span>
            </p>

            {/* Benefits Pills */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6 sm:mb-8 px-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-1.5 sm:gap-2 bg-white/10 backdrop-blur-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 border border-white/20">
                  <benefit.icon className="w-3 h-3 sm:w-4 sm:h-4 text-green-400" />
                  <span className="text-xs sm:text-sm font-medium">{benefit.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
              <Link
                to="/register/student"
                className="group relative bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] transition-all duration-300 transform hover:scale-105 shadow-2xl w-full sm:w-auto overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center">
                  Find Your Perfect Room
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </Link>
              <Link
                to="/register/owner"
                className="group relative border-2 border-white/40 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg hover:bg-gradient-to-r hover:from-white hover:to-gray-100 hover:text-purple-900 hover:border-transparent transition-all duration-300 transform hover:scale-105 backdrop-blur-md shadow-xl w-full sm:w-auto overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center">
                  List Your Property
                  <Home className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform" />
                </span>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 sm:mt-12 flex flex-wrap justify-center items-center gap-4 sm:gap-6 text-gray-400 px-4">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-green-400" />
                <span className="text-xs sm:text-sm">100% Verified</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Users className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400" />
                <span className="text-xs sm:text-sm">50K+ Students</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current" />
                <span className="text-xs sm:text-sm">4.9/5 Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 sm:py-12 bg-gradient-to-r from-slate-800/50 to-slate-900/50 backdrop-blur-xl border-y border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Trusted by Thousands
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-300">Join the largest student housing community in India</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="group text-center transform hover:scale-105 transition-all duration-300">
                <div className="relative mb-4">
                  <div className={`w-16 h-16 mx-auto rounded-xl bg-gradient-to-br ${
                    stat.color === 'text-blue-400' ? 'from-blue-500/20 to-blue-600/20' :
                    stat.color === 'text-green-400' ? 'from-green-500/20 to-green-600/20' :
                    stat.color === 'text-purple-400' ? 'from-purple-500/20 to-purple-600/20' :
                    'from-yellow-500/20 to-yellow-600/20'
                  } flex items-center justify-center backdrop-blur-sm border border-white/10 group-hover:border-white/30 transition-all`}>
                    <stat.icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                </div>
                <div className={`text-3xl md:text-4xl font-black mb-2 ${stat.color} group-hover:scale-105 transition-transform`}>
                  {stat.number}
                </div>
                <p className="text-gray-300 font-medium text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-10 sm:py-16 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl md:text-4xl font-black mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Why Students Love Us
            </h2>
            <p className="text-base text-gray-300 max-w-2xl mx-auto">
              Experience the future of student housing
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, description, color }, i) => (
              <div
                key={i}
                className="group relative p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl hover:border-white/30 transition-all duration-500 transform hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}></div>
                <div className="relative mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                  {title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-10 sm:py-16 bg-gradient-to-br from-slate-900/80 to-blue-900/80 backdrop-blur-xl border-y border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl md:text-4xl font-black mb-4 bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Success Stories
            </h2>
            <p className="text-base text-gray-300">Real experiences from our community</p>
          </div>

          {/* Featured Testimonial */}
          <div className="relative mb-10">
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-white/20 rounded-2xl p-6 md:p-8 text-center transform hover:scale-105 transition-all duration-500 shadow-xl">
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-400 fill-current animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
                ))}
              </div>
              <blockquote className="text-lg md:text-xl font-medium text-gray-200 mb-6 leading-relaxed">
                "{testimonials[currentTestimonial].content}"
              </blockquote>
              <div className="flex items-center justify-center gap-3">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonials[currentTestimonial].color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                  {testimonials[currentTestimonial].avatar}
                </div>
                <div className="text-left">
                  <div className="text-lg font-bold text-white">{testimonials[currentTestimonial].name}</div>
                  <div className="text-gray-400 text-sm">{testimonials[currentTestimonial].role}</div>
                </div>
              </div>
            </div>
            {/* Navigation Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentTestimonial ? 'bg-blue-400 w-6' : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 sm:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border border-white/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 shadow-xl">

            <h2 className="text-3xl md:text-4xl font-black mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Ready to Find Your Dream Home?
            </h2>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Join <span className="text-blue-400 font-bold">50,000+ students</span> who found their perfect accommodation.
              <br className="hidden md:block" />
              <span className="text-green-400 font-semibold">Zero brokerage</span> •{' '}
              <span className="text-purple-400 font-semibold">Instant booking</span> •{' '}
              <span className="text-yellow-400 font-semibold">24/7 support</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/register/student"
                className="group bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-xl w-full sm:w-auto"
              >
                <span className="flex items-center justify-center">
                  Start Your Journey
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-slate-900 to-black border-t border-white/10 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="mb-4">
                <Logo size="md" showText={true} />
                <div className="text-xs text-gray-400 mt-1">India's #1 Student Housing Platform</div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-4 max-w-sm">
                Revolutionizing student accommodation with verified properties and seamless booking experience.
              </p>
              <div className="flex items-center gap-4 text-xs text-gray-400">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>50K+ Active Users</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-400 fill-current" />
                  <span>4.9/5 Rating</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4 text-sm">For Students</h3>
              <ul className="space-y-2">
                {[
                  { to: '/register/student', text: 'Find Hostels' },
                  { to: '/login', text: 'My Bookings' },
                  { to: '#', text: 'Help Center' }
                ].map((link, index) => (
                  <li key={index}>
                    <Link to={link.to} className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-2 group text-sm">
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4 text-sm">For Owners</h3>
              <ul className="space-y-2">
                {[
                  { to: '/register/owner', text: 'List Property' },
                  { to: '/login', text: 'Owner Dashboard' },
                  { to: '#', text: 'Resources' }
                ].map((link, index) => (
                  <li key={index}>
                    <Link to={link.to} className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-2 group text-sm">
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
            <div className="text-gray-400 text-xs">
              © 2024 Hostel Finder. All rights reserved. Made with ❤️ for students.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default HomePage
