import { useState, useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../lib/theme-provider'
import { cn } from '../../lib/utils'

export default function ThemeToggle({ className }) {
  const { theme, toggleTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <button
        className={cn(
          'p-2 rounded-lg bg-gray-800 text-gray-200 hover:bg-gray-700 transition-colors',
          className
        )}
        aria-label="Toggle theme"
      >
        <Sun size={20} />
      </button>
    )
  }

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        'p-2 rounded-lg bg-gray-800 text-gray-200 hover:bg-gray-700 transition-all duration-300',
        'hover:scale-110 active:scale-95',
        'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900',
        className
      )}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {theme === 'dark' ? (
        <Sun size={20} className="animate-scale-in" />
      ) : (
        <Moon size={20} className="animate-scale-in" />
      )}
    </button>
  )
}

