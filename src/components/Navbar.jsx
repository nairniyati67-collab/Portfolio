import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { navLinks } from '../data/portfolioData'
import { scrollToSection } from '../hooks/useScrollSpy'

export default function Navbar({ activeSection }) {
  const { isDark, toggleTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  const handleNavClick = (id) => {
    setIsOpen(false)
    if (isHome) {
      scrollToSection(id)
    } else {
      navigate(`/#${id}`)
      setTimeout(() => scrollToSection(id), 100)
    }
  }

  const handleLogoClick = () => {
    setIsOpen(false)
    if (isHome) {
      scrollToSection('home')
    } else {
      navigate('/')
    }
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <nav
        className="mx-4 mt-4 rounded-2xl border border-white/10 bg-white/70 px-4 py-3 shadow-lg backdrop-blur-xl dark:bg-navy-900/70 sm:mx-6 lg:mx-8"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handleLogoClick}
            className="font-display text-lg font-bold gradient-text"
          >
            NBN
          </button>

          <ul className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`nav-link text-slate-600 hover:text-accent-cyan dark:text-slate-300 dark:hover:text-accent-cyan ${
                    isHome && activeSection === link.id ? 'active text-accent-cyan' : ''
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            {!isHome && (
              <Link
                to="/"
                className="hidden text-sm font-medium text-accent-cyan hover:underline sm:block"
              >
                Portfolio
              </Link>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-xl p-2 text-slate-600 transition-colors hover:bg-slate-200/50 dark:text-slate-300 dark:hover:bg-white/10"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-xl p-2 text-slate-600 md:hidden dark:text-slate-300"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 flex flex-col gap-2 border-t border-slate-200/50 pt-4 md:hidden dark:border-white/10"
            >
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                      isHome && activeSection === link.id
                        ? 'bg-accent-cyan/10 text-accent-cyan'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}
