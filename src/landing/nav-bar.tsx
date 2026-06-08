import { FC, useContext, useState } from 'react'
import { Sun, Moon, Info, LogOut, Github } from 'lucide-react'
import { ColorSchemeContext } from '../utils/theme/theme-context'
import { ProjectInfoModal } from '../comps/project-info-modal'

interface NavBarProps {
  authenticated: boolean
  userName?: string
  avatarUrl?: string
  onSignOut?: () => void
}

const NavBar: FC<NavBarProps> = ({
  authenticated,
  userName,
  avatarUrl,
  onSignOut,
}) => {
  const { colorScheme, setColorScheme } = useContext(ColorSchemeContext)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const isDark = colorScheme === 'dark'

  const toggleTheme = () => {
    const newTheme = isDark ? 'light' : 'dark'
    setColorScheme(newTheme)
  }

  return (
    <>
      <nav className="w-full px-6 py-4 flex items-center justify-between border-b border-zinc-200/40 dark:border-zinc-800/40 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md sticky top-0 z-[99] transition-all duration-200">
        {/* Left: Brand & Info */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <svg
              viewBox="0 0 24 24"
              className="w-8 h-8 text-blue-600 dark:text-blue-400 fill-current"
            >
              <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
            </svg>
            <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
              DrawCall
            </span>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <Info className="w-4 h-4" />
            <span>About Project</span>
          </button>
        </div>

        {/* Right: Actions & Profile */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/swapnilnegi/mooz"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            title="GitHub Repository"
          >
            <Github className="w-5 h-5" />
          </a>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          {/* Authenticated User Actions */}
          {authenticated && (
            <div className="flex items-center gap-3 border-l border-zinc-200 dark:border-zinc-800 pl-4 ml-1">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-350">
                {userName || 'Guest'}
              </span>
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="Profile"
                  className="w-8 h-8 rounded-full object-cover border border-zinc-200 dark:border-zinc-800"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-sm">
                  {(userName || 'G')[0].toUpperCase()}
                </div>
              )}
              {onSignOut && (
                <button
                  onClick={onSignOut}
                  className="p-2 rounded-full text-red-500 hover:bg-red-500/10 transition-colors"
                  title="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </nav>

      <ProjectInfoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  )
}

export default NavBar
