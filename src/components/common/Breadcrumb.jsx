import { Link, useLocation } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export default function Breadcrumb() {
  const location = useLocation()
  const paths = location.pathname.split('/').filter(Boolean)

  const breadcrumbItems = [
    { label: 'Home', path: '/', icon: Home },
    ...paths.map((path, index) => ({
      label: path.charAt(0).toUpperCase() + path.slice(1).replace(/-/g, ' '),
      path: '/' + paths.slice(0, index + 1).join('/'),
    })),
  ]

  return (
    <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-4 px-1">
      {breadcrumbItems.map((item, index) => {
        const isLast = index === breadcrumbItems.length - 1
        const Icon = item.icon

        return (
          <div key={item.path} className="flex items-center space-x-2">
            {index > 0 && (
              <ChevronRight size={16} className="text-gray-400" />
            )}
            {isLast ? (
              <span className="text-gray-900 dark:text-white font-medium">
                {Icon && <Icon size={16} className="inline mr-1" />}
                {item.label}
              </span>
            ) : (
              <Link
                to={item.path}
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center"
              >
                {Icon && <Icon size={16} className="inline mr-1" />}
                {item.label}
              </Link>
            )}
          </div>
        )
      })}
    </nav>
  )
}

