import { useEffect, useRef, RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollAnimationConfig, AnimationDirection } from '../types'

interface Props extends ScrollAnimationConfig {
  direction?: AnimationDirection
}

export const useScrollAnimation = <T extends HTMLElement = HTMLDivElement>({
  direction = 'up',
  offset = 60,
  delay = 0,
  duration = 0.6,
  instant = false,
  start = 'top 90%',
  end = 'top 50%',
}: Props = {}): RefObject<T> => {
  const ref = useRef<T>(null)

  useEffect(() => {
    if (!ref.current) return

    const el = ref.current

    // handle instant mode
    if (instant) {
      gsap.set(el, { opacity: 1, filter: 'blur(0px)', x: 0, y: 0 })
      return
    }

    // direction mapping
    const xMap: Record<string, number> = {
      left: -offset,
      right: offset,
    }
    const yMap: Record<string, number> = {
      down: offset,
      up: -offset,
    }

    // set initial state
    if (direction === 'left' || direction === 'right') {
      gsap.set(el, {
        opacity: 0,
        filter: 'blur(16px)',
        x: xMap[direction],
        y: 0,
      })
    } else {
      gsap.set(el, {
        opacity: 0,
        filter: 'blur(16px)',
        x: 0,
        y: yMap[direction],
      })
    }

    // animate on scroll
    gsap.to(el, {
      opacity: 1,
      filter: 'blur(0px)',
      x: 0,
      y: 0,
      duration,
      delay,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start,
        end,
        scrub: false,
      },
    })

    // cleanup
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars?.trigger === el) {
          trigger.kill()
        }
      })
    }
  }, [direction, offset, delay, duration, instant, start, end])

  return ref
}

