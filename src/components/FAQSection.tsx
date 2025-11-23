import { useState, useRef, useEffect } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { gsap } from 'gsap'
import { FAQItem } from '../types'
import { getAssetUrl } from '../utils/getAssetUrl'

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const accordionRef = useRef<HTMLDivElement>(null)

  const sectionRef = useScrollAnimation({ delay: 0.2, direction: 'up', offset: 100 })
  const badgeRef = useScrollAnimation({ delay: 0.1 })
  const titleRef = useScrollAnimation({ delay: 0.2 })
  const descRef = useScrollAnimation({ delay: 0.3 })
  const accordionContainerRef = useScrollAnimation({ delay: 0.4 })

  const faqs: FAQItem[] = [
    {
      question: 'Who am I?',
      answer:
        'I am an AI assistant designed to help aspirants prepare for the UPSC exams. I use the power of AI to provide personalized guidance and support throughout your preparation journey.',
    },
    {
      question: 'What are the study materials I am trained on?',
      answer: 'I draw knowledge from NCERT books, standard reference materials, and newspapers.',
    },
    {
      question: 'Is there a free trial available?',
      answer:
        'Yes, we offer a free trial period to allow you to experience the platform before committing to a subscription.',
    },
  ]

  // animate accordion on toggle
  useEffect(() => {
    if (!accordionRef.current) return

    const items = accordionRef.current.querySelectorAll('.accordion-item')
    items.forEach((item, index) => {
      const content = item.querySelector('.accordion-content') as HTMLElement
      const arrow = item.querySelector('.accordion-arrow svg') as HTMLElement

      if (index === activeIndex) {
        // open
        content.classList.remove('hidden')
        gsap.to(content, {
          height: 'auto',
          opacity: 1,
          duration: 0.3,
          ease: 'power2.out',
        })
        if (arrow) {
          gsap.to(arrow, { rotation: 180, duration: 0.3 })
        }
      } else {
        // close
        gsap.to(content, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.out',
          onComplete: () => {
            content.classList.add('hidden')
          },
        })
        if (arrow) {
          gsap.to(arrow, { rotation: 0, duration: 0.3 })
        }
      }
    })
  }, [activeIndex])

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section
      id="faq"
      className="relative pb-14 pt-14 md:pb-16 md:pt-16 lg:pb-[0px] lg:pt-[0px] xl:pb-[0px] xl:pt-[0px] overflow-hidden"
    >
      <figure
        ref={sectionRef}
        className="cta-gradient absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl sm:max-w-4xl md:max-w-5xl lg:max-w-6xl -translate-y-1/3 md:-translate-y-3/5 lg:-translate-y-4/5 rotate-[10deg] z-0 select-none pointer-events-none overflow-hidden"
      >
        <img src={getAssetUrl('images/gradient/gradient-40.png')} alt="" className="w-full h-auto max-w-full" />
      </figure>
      <div className="main-container">
        <div className="text-center space-y-3 mb-14 md:mb-16">
          <span ref={badgeRef} className="badge badge-green mb-3.5 md:mb-5">
            Faq
          </span>
          <h2 ref={titleRef}>
            Frequently <span className="text-primary-500 inline-block">asked</span> Questions
          </h2>
          <p ref={descRef} className="lg:max-w-2xl mx-auto">
            By offering concise and informative responses, this section helps users find solutions without the need to
            contact customer support, saving time
          </p>
        </div>

        <div
          ref={accordionContainerRef}
          className="accordion max-w-3xl w-full space-y-4 mx-auto"
        >
          <div ref={accordionRef}>
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="accordion-item group bg-white dark:bg-background-5 border border-stroke-4 dark:border-stroke-8 rounded-lg px-6 overflow-hidden relative z-10"
              >
                <div className="-z-10 absolute -top-[150%] sm:-top-[220%] md:-top-[300%] lg:-top-[190%] xl:-top-[290%] -right-[10%] sm:-right-1/2 w-[708px] h-[708px] pointer-events-none group-hover:opacity-100 transition-opacity duration-300 opacity-0 select-none">
                  <img src={getAssetUrl('images/gradient/gradient-23.png')} alt="" />
                </div>
                <button
                  onClick={() => toggleAccordion(index)}
                  className="accordion-action flex items-center cursor-pointer justify-between sm:pt-8 pt-5 sm:pb-8 pb-5 w-full"
                >
                  <span className="flex-1 text-left sm:text-heading-6 text-tagline-1 font-normal text-secondary dark:text-accent">
                    {faq.question}
                  </span>
                  <span className="sm:ml-auto ml-2.5 block accordion-arrow">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      width="16"
                      height="16"
                    >
                      <path
                        strokeOpacity="0.8"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m19.5 8.25-7.5 7.5-7.5-7.5"
                        className="stroke-secondary dark:stroke-accent"
                      />
                    </svg>
                  </span>
                </button>
                <div className="accordion-content hidden">
                  <div className="border-t border-t-stroke-2 dark:border-t-stroke-6 sm:pt-6 pt-5 sm:pb-8 pb-5">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQSection

