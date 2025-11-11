import { motion } from 'framer-motion'
import { Loader2, RefreshCw, Download, Upload } from 'lucide-react'

const CommonLoader = ({ 
  type = 'default', 
  message = 'Loading...', 
  size = 'medium',
  fullScreen = false 
}) => {
  const getIcon = () => {
    switch (type) {
      case 'refresh':
        return <RefreshCw className={`${getIconSize()} text-yellow-400 animate-spin`} style={{ animationDuration: '1s' }} />
      case 'download':
        return <Download className={`${getIconSize()} text-green-400 animate-bounce`} />
      case 'upload':
        return <Upload className={`${getIconSize()} text-blue-400 animate-bounce`} />
      default:
        return <Loader2 className={`${getIconSize()} text-yellow-400 animate-spin`} />
    }
  }

  const getIconSize = () => {
    switch (size) {
      case 'small':
        return 'w-6 h-6'
      case 'large':
        return 'w-16 h-16'
      default:
        return 'w-12 h-12'
    }
  }

  const getTextSize = () => {
    switch (size) {
      case 'small':
        return 'text-sm'
      case 'large':
        return 'text-xl'
      default:
        return 'text-lg'
    }
  }

  const containerClasses = fullScreen 
    ? "h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800"
    : "flex flex-col items-center justify-center p-8"

  return (
    <div className={containerClasses}>
      {fullScreen && (
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text 
                     bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 drop-shadow-lg mb-8"
        >
          Hostel Finder
        </motion.h1>
      )}

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: type === 'refresh' ? 0.2 : 0.5 }}
        className="mb-4"
      >
        {getIcon()}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ 
          duration: type === 'refresh' ? 0.3 : 0.8, 
          delay: type === 'refresh' ? 0.1 : 0.2 
        }}
        className={`${fullScreen ? 'text-white' : 'text-gray-600'} ${getTextSize()} font-medium text-center`}
      >
        {message}
      </motion.p>

      {type === 'refresh' && fullScreen && (
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '200px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="h-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mt-6"
        />
      )}
    </div>
  )
}

export default CommonLoader