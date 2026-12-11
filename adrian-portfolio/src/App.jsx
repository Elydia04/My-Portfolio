import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { Analytics } from '@vercel/analytics/react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Resume from './components/Resume'
import Game from './components/Game'
import Contact from './components/Contact'
import Footer from './components/Footer'

function initialTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage unavailable, theme still applies for this session */
    }
  }, [theme])

  // The new theme wipes across the page from left to right (see
  // ::view-transition rules in index.css). Without View Transitions support,
  // or under reduced motion, it simply switches.
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const apply = () => {
      flushSync(() => setTheme(next))
      document.documentElement.classList.toggle('dark', next === 'dark')
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduce) {
      apply()
      return
    }
    document.startViewTransition(apply)
  }

  return (
    <>
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <Projects />
        <About />
        <Resume />
        <Game />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </>
  )
}
