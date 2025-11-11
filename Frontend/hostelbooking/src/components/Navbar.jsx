import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useAuth } from '../hooks/useAuth'
import { useState, useRef, useEffect } from 'react'
import {
  Menu,
  X,
  Building2,
  BookOpen,
  CreditCard,
  LayoutDashboard,
  ClipboardList,
  User,
  LogOut,
  Star,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Navbar = () => {
  const { userInfo } = useSelector((state) => state.auth)
  const { logout } = useAuth()
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const menuRef = useRef(null)

  // Close profile dropdown when clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowProfileMenu(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close mobile sidebar when resizing to desktop view
  useEffect(() => {
    const handleResize = () => {
      // Close sidebar if screen width is >= 768px (md breakpoint)
      if (window.innerWidth >= 768 && isOpen) {
        setIsOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [isOpen])

  const getNavigationItems = () => {
    switch (userInfo?.role) {
      case 'student':
        return [
          { to: '/student', label: 'Dashboard', icon: LayoutDashboard },
          { to: '/student/hostels', label: 'Browse Hostels', icon: Building2 },
          { to: '/student/bookings', label: 'My Bookings', icon: ClipboardList },
          { to: '/student/my-reviews', label: 'My Reviews', icon: Star },
          { to: '/student/my-transactions', label: 'Transactions', icon: CreditCard },
        ]
      case 'owner':
        return [
          { to: '/owner', label: 'Dashboard', icon: LayoutDashboard },
          { to: '/owner/hostels', label: 'My Hostels', icon: Building2 },
          { to: '/owner/bookings', label: 'Bookings', icon: BookOpen },
          { to: '/owner/reviews', label: 'Reviews', icon: Star },
          { to: '/owner/transactions', label: 'Transactions', icon: CreditCard },
        ]
      case 'admin':
        return [
          { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
          { to: '/admin/users', label: 'Users', icon: User },
          { to: '/admin/hostels', label: 'Hostels', icon: Building2 },
          { to: '/admin/bookings', label: 'Bookings', icon: BookOpen },
          { to: '/admin/reviews', label: 'Reviews', icon: Star },
          { to: '/admin/transactions', label: 'Transactions', icon: CreditCard },
        ]
      default:
        return []
    }
  }

  const getTitle = () => {
    switch (userInfo?.role) {
      case 'owner':
        return '🏠 Hostel Finder – Owner'
      case 'admin':
        return '🛡️ Hostel Finder – Admin'
      default:
        return '🎓 Hostel Finder'
    }
  }

  const navigationItems = getNavigationItems()
  const profileLink = `/${userInfo?.role}/profile`
  const profileImage =
    userInfo?.profilePic || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left side */}
          <div className="flex items-center gap-4">
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gradient-to-r hover:from-purple-100 hover:to-pink-100 transition-all"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? (
                <X size={24} className="text-gray-700" />
              ) : (
                <Menu size={24} className="text-gray-700" />
              )}
            </button>

            <Link
              to={`/${userInfo?.role}`}
              className="flex items-center gap-2 group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all">
                <span className="text-white font-bold text-lg">H</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                  {getTitle()}
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navigationItems.map(({ to, label, icon: Icon }) => {
              const isActive = location.pathname === to
              return (
                <motion.div
                  key={to}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to={to}
                    className={`relative flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white shadow-lg'
                        : 'text-gray-700 hover:bg-gradient-to-r hover:from-purple-100 hover:to-pink-100'
                    }`}
                  >
                    <Icon size={18} />
                    <span>{label}</span>
                  </Link>
                </motion.div>
              )
            })}

            {/* Profile Dropdown */}
            <div className="relative ml-4 pl-4 border-l border-gray-200" ref={menuRef}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-gradient-to-r hover:from-purple-100 hover:to-pink-100 transition-all"
              >
                <img
                  src={profileImage}
                  alt="User"
                  className="w-9 h-9 rounded-full border-2 border-gradient-to-r from-purple-500 to-pink-500 shadow-md"
                />
                <span className="text-sm font-semibold text-gray-700 hidden lg:block">
                  {userInfo?.name}
                </span>
              </motion.button>

              <AnimatePresence>
                {showProfileMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-56 bg-white/95 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-2xl py-2 z-50 overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-800">{userInfo?.name}</p>
                      <p className="text-xs text-gray-500 capitalize">{userInfo?.role}</p>
                    </div>
                    <Link
                      to={profileLink}
                      onClick={() => setShowProfileMenu(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all"
                    >
                      <User size={18} className="text-purple-600" />
                      <span className="font-medium">View Profile</span>
                    </Link>
                    <button
                      onClick={() => {
                        logout()
                        setShowProfileMenu(false)
                      }}
                      className="flex items-center gap-3 w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-all"
                    >
                      <LogOut size={18} />
                      <span className="font-medium">Logout</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Sidebar */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 h-screen w-80 bg-white shadow-2xl z-50 flex flex-col overflow-y-auto"
            >
              {/* Header */}
              <div className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 p-6">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-xl">H</span>
                    </div>
                    <div>
                      <h2 className="text-white font-bold text-lg">Menu</h2>
                      <p className="text-white/80 text-xs">Navigation</p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(false)}
                    className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all"
                  >
                    <X size={20} className="text-white" />
                  </motion.button>
                </div>
              </div>

              {/* Profile Section */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center gap-4">
                  <motion.img
                    src={profileImage}
                    alt="User"
                    className="w-14 h-14 rounded-full border-2 border-purple-500 shadow-lg"
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-800 truncate">{userInfo?.name}</p>
                    <p className="text-sm text-gray-500 capitalize">{userInfo?.role}</p>
                    <Link
                      to={profileLink}
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center gap-1 text-xs text-purple-600 hover:text-purple-700 font-medium mt-1"
                    >
                      View Profile
                      <User size={12} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Navigation Links */}
              <div className="flex-1 p-4 space-y-2">
                {navigationItems.map(({ to, label, icon: Icon }, index) => {
                  const isActive = location.pathname === to
                  return (
                    <motion.div
                      key={to}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Link
                        to={to}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                          isActive
                            ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white shadow-lg'
                            : 'text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50'
                        }`}
                      >
                        <Icon size={20} />
                        <span>{label}</span>
                      </Link>
                    </motion.div>
                  )
                })}
              </div>

              {/* Logout Button */}
              <div className="p-4 border-t border-gray-100">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    logout()
                    setIsOpen(false)
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 rounded-xl text-sm font-bold shadow-lg hover:shadow-xl transition-all"
                >
                  <LogOut size={18} />
                  Logout
                </motion.button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
