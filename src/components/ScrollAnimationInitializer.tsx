import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const ScrollAnimationInitializer = () => {
  useEffect(() => {
    // handle instant animations
    const elements = document.querySelectorAll('[data-ns-animate]')
    elements.forEach((el) => {
      if (el.getAttribute('data-instant') === 'true') {
        gsap.set(el, { opacity: 1, filter: 'blur(0px)' })
      }
    })

    ScrollTrigger.refresh()
  }, [])

  return null
}

export default ScrollAnimationInitializer

