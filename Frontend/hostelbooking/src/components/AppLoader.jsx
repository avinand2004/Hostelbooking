import { motion } from 'framer-motion'
import { Home, Sparkles } from 'lucide-react'

const AppLoader = ({ message = 'Loading...' }) => {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 p-4">
      {/* Animated gradient orbs */}
      <motion.div
        className="absolute top-0 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-br from-cyan-400/40 to-blue-500/40 rounded-full blur-3xl"
        animate={{
          x: [0, 50, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-br from-pink-400/40 to-rose-500/40 rounded-full blur-3xl"
        animate={{
          x: [0, -50, 0],
          y: [0, 50, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-br from-amber-400/30 to-orange-500/30 rounded-full blur-3xl"
        animate={{
          x: [-50, 50, -50],
          y: [-50, 50, -50],
          scale: [1, 1.4, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating sparkles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: 0,
          }}
          animate={{
            y: [null, Math.random() * window.innerHeight],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        >
          <Sparkles className="w-4 h-4 text-white/60" />
        </motion.div>
      ))}

      {/* Main content container */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo container with multiple rotating rings */}
        <motion.div
          className="relative flex items-center justify-center mb-8"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'backOut' }}
        >
          {/* Outer rotating ring */}
          <motion.div
            className="absolute w-40 h-40 sm:w-48 sm:h-48 rounded-full border-4 border-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 opacity-30"
            style={{ padding: '2px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />
          
          {/* Middle rotating ring */}
          <motion.div
            className="absolute w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-transparent bg-gradient-to-r from-pink-400 via-rose-500 to-orange-500 opacity-40"
            animate={{ rotate: -360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />

          {/* Inner pulsing ring */}
          <motion.div
            className="absolute w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Logo icon */}
          <motion.div
            className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-white via-blue-50 to-purple-100 flex items-center justify-center shadow-2xl"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Home className="w-10 h-10 sm:w-12 sm:h-12 text-purple-600" strokeWidth={2.5} />
          </motion.div>
        </motion.div>

        {/* App name with gradient text */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl sm:text-6xl md:text-7xl font-black mb-3"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-blue-200 drop-shadow-lg">
            Hostel
          </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-rose-200 to-orange-200 drop-shadow-lg">
            {' '}Finder
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-white/90 text-sm sm:text-base font-medium tracking-wider mb-8"
        >
          Your Perfect Stay Awaits
        </motion.p>

        {/* Loading message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="text-white/80 text-base sm:text-lg font-semibold tracking-wide mb-6"
        >
          {message}
        </motion.p>

        {/* Modern loading bar */}
        <div className="w-64 sm:w-80 h-2 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-full"
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        {/* Animated dots */}
        <div className="flex space-x-2 mt-6">
          {[0, 1, 2, 3].map((index) => (
            <motion.div
              key={index}
              className="w-2 h-2 rounded-full bg-white"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: index * 0.2,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      </div>

      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10 pointer-events-none" />
    </div>
  )
}

export default AppLoader
