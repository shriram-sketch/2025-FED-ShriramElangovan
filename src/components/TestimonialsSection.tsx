import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useEffect, useRef, useState } from 'react'
import { Testimonial } from '../types'
import TestimonialCard from './TestimonialCard'

const TESTIMONIALS: Testimonial[] = [
    {
      text: 'I cleared both Prelims and Mains with ease. The AI mentor made my preparation structured and stress-free. A big thanks to I, Saras for being my constant guide!',
      name: 'Saranya Nair',
      role: 'UPSC Aspirant',
      image: '/img-isaras/test-saranya.png',
    },
    {
      text: 'The cascading filters in Ask Saras are incredibly useful - it\'s like having a personalized mentor who understands what I need instantly. Truly unique!',
      name: 'Muthukumaran S',
      role: 'UPSC Aspirant',
      image: '/img-isaras/test-muthu.png',
},
    {
      text: 'The application\'s clean UI and smart navigation made learning seamless. I could focus on studying without distractions - a flawless experience.',
      name: 'Vinoth Kumar',
      role: 'UPSC Aspirant',
      image: '/img-isaras/test-vinoth.png',
    },
    {
      text: 'The Current Affairs Analysis is a total game changer! I no longer waste hours collecting news. I, Saras summarizes everything with UPSC relevance - it\'s like reading The Hindu and a topper\'s notes combined.',
      name: 'Priya Sharma',
      role: 'UPSC Aspirant',
      image: '/img-isaras/test-priya.png',
    },
    {
      text: 'The Mains Evaluation feature blew my mind. Getting AI-based feedback instantly helped me improve my answer writing every single day - it feels like having a personal evaluator 24x7.',
      name: 'Arjun Mehta',
      role: 'UPSC Mains Candidate',
      image: '/img-isaras/test-arjun.png',
    },
]

const TestimonialsSection = () => {
  const badgeRef = useScrollAnimation({ delay: 0.1 })
  const titleRef = useScrollAnimation({ delay: 0.2 })
  const descRef = useScrollAnimation({ delay: 0.3 })
  const marqueeRef = useScrollAnimation({ delay: 0.4 })
  const containerRef = useRef<HTMLDivElement>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  // auto rotate every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev + 1 >= TESTIMONIALS.length) {
          return 0
        }
        return prev + 1
      })
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  // update carousel transform
  useEffect(() => {
    if (!containerRef.current) return

    const cardWidth = 358 + 32 // card + gap
    const translateX = -currentIndex * cardWidth
    containerRef.current.style.transform = `translateX(${translateX}px)`
    containerRef.current.style.transition = 'transform 0.6s ease-in-out'
  }, [currentIndex])

  return (
    <section className="py-14 md:py-20 lg:py-24 space-y-16 relative overflow-hidden">
      <figure
        data-ns-animate
        data-delay="0.4"
        data-offset="100"
        data-direction="left"
        className="absolute w-96 lg:w-[500px] -top-48 -left-24 lg:-top-60 lg:-left-12 select-none pointer-events-none"
        aria-hidden="true"
      >
        <img src="/images/gradient/gradient-32.png" alt="" className="size-full object-cover" />
      </figure>
      <div className="main-container">
        <div className="space-y-5 max-w-3xl mx-auto text-center">
          <span ref={badgeRef} className="badge badge-cyan">
            Success Stories
          </span>
          <div className="space-y-3">
            <h2 ref={titleRef}>
              Hear from Aspirants <br /> Who Trust <span className="text-primary-500 font-semibold">I, Saras</span>
            </h2>
            <p ref={descRef}>
              See how I, Saras has helped UPSC aspirants simplify their preparation, <br /> boost confidence, and achieve
              their goals with the power of AI mentoring.
            </p>
          </div>
        </div>
      </div>
      <div className="overflow-hidden w-full">
        <div ref={marqueeRef} className="cards-marquee-container overflow-x-hidden">
          <div ref={containerRef} className="flex items-center gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </div>
      <figure
        data-ns-animate
        data-delay="0.4"
        data-offset="100"
        data-direction="right"
        className="absolute w-48 lg:w-72 -bottom-12 right-2 select-none pointer-events-none"
        aria-hidden="true"
      >
        <img src="/images/gradient/gradient-25.png" alt="" className="size-full object-cover" />
      </figure>
    </section>
  )
}

export default TestimonialsSection

