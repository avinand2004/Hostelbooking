import { Home } from 'lucide-react'

const Logo = ({ size = 'md', showText = true }) => {
  const sizes = {
    sm: { icon: 'w-6 h-6', text: 'text-lg' },
    md: { icon: 'w-8 h-8', text: 'text-xl' },
    lg: { icon: 'w-10 h-10', text: 'text-2xl' }
  }

  const currentSize = sizes[size] || sizes.md

  return (
    <div className="flex items-center gap-2">
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-2 shadow-lg">
        <Home className={`${currentSize.icon} text-white`} />
      </div>
      {showText && (
        <span className={`${currentSize.text} font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent`}>
          Hostel Finder
        </span>
      )}
    </div>
  )
}

export default Logo
