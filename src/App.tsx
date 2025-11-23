import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HomePage from './pages/HomePage'
import AboutUsPage from './pages/AboutUsPage'
import TermsAndConditionsPage from './pages/TermsAndConditionsPage'
import ScrollAnimationInitializer from './components/ScrollAnimationInitializer'

// register GSAP plugin
gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    // set default theme to light
    document.documentElement.classList.remove('dark')
    document.documentElement.classList.add('light')
  }, [])

  return (
    <>
      <ScrollAnimationInitializer />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
      </Routes>
    </>
  )
}

export default App

