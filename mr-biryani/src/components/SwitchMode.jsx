import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/useTheme'

export default function SwitchMode({ width = 144, height = 72, className = '' }) {
  const { theme, setTheme } = useTheme()
  const isDark = theme === 'dark'
  const iconSize = height * 0.42

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={`relative inline-flex shrink-0 items-center overflow-hidden rounded-lg border-2 border-[#D4A63A]/40 bg-white/10 transition-colors focus-visible:outline-focus focus-visible:outline-offset-4 ${className}`}
      style={{ width, height }}
    >
      <span className="absolute inset-0 z-20 flex items-center justify-between px-1.5">
        <Sun
          aria-hidden="true"
          size={iconSize}
          className={`transition-colors ${isDark ? 'text-neutral-400' : 'text-[#D4A63A]'}`}
        />
        <Moon
          aria-hidden="true"
          size={iconSize}
          className={`transition-colors ${isDark ? 'text-[#D4A63A]' : 'text-neutral-400'}`}
        />
      </span>
      <span
        aria-hidden="true"
        className={`absolute top-0 z-10 rounded-md border-2 border-[#D4A63A]/50 bg-[#111010] shadow-md transition-transform duration-300 ease-out ${isDark ? 'translate-x-full' : 'translate-x-0'}`}
        style={{ width: height, height, left: -2 }}
      />
    </button>
  )
}
