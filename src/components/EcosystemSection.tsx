import { useState, useEffect, useRef } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { getAssetUrl } from '../utils/getAssetUrl'
import { gsap } from 'gsap'

const EcosystemSection = () => {
  const [activeTab, setActiveTab] = useState(0)
  const activeTabBarRef = useRef<HTMLDivElement>(null)
  const tabBarRef = useRef<HTMLDivElement>(null)

  const sectionRef = useScrollAnimation({ delay: 0.3 })
  const titleRef = useScrollAnimation({ delay: 0.2 })
  const descRef = useScrollAnimation({ delay: 0.3 })
  const tabContent1Ref = useScrollAnimation({ delay: 0.4 })
  const tabContent2Ref = useScrollAnimation({ delay: 0.4 })
  const tabContent3Ref = useScrollAnimation({ delay: 0.4 })

  useEffect(() => {
    if (!activeTabBarRef.current || !tabBarRef.current) return

    const buttons = tabBarRef.current.querySelectorAll('button')
    const activeButton = buttons[activeTab]
    if (activeButton) {
      const buttonRect = activeButton.getBoundingClientRect()
      const containerRect = tabBarRef.current.getBoundingClientRect()
      const left = buttonRect.left - containerRect.left
      const width = buttonRect.width
      gsap.to(activeTabBarRef.current, {
        left: `${left}px`,
        width: `${width}px`,
        duration: 0.3,
        ease: 'power2.out',
      })
    }
  }, [activeTab])

  const tabs = [
    {
      title: 'Ask Saras',
      mobileTitle: 'Ask Saras',
      content: {
        heading: (
          <>
            Ask Saras<br className="hidden lg:block" />
            Your <span className="text-primary-500">AI-powered UPSC Mentor.</span>
          </>
        ),
        description:
          'Have a doubt? Ask Saras right away! From intricate polity concepts to challenging economy topics - get accurate, easy-to-grasp explanations powered by AI, fine-tuned for UPSC aspirants',
        features: [
          {
            icon: 'img-isaras/ic-1.png',
            title: 'Instant Doubt Resolution',
            desc: 'Get answers in seconds, not hours.',
          },
          {
            icon: 'img-isaras/ic-2.png',
            title: 'Context-Aware Guidance',
            desc: 'Understand not just the "what," but also the "why."',
          },
          {
            icon: 'img-isaras/ic-3.png',
            title: 'Topic-based Clarity',
            desc: 'Deep insights and explanations tailored to UPSC standards.',
          },
        ],
        image: 'img-isaras/ask-saras.png',
      },
    },
    {
      title: 'PYQ',
      mobileTitle: 'PYQ',
      content: {
        heading: (
          <>
            Practice Smarter with <span className="text-primary-500 inline-block">AI-curated Question Sets.</span>
          </>
        ),
        description:
          'Master every subject with intelligently structured Previous Year Questions (PYQs) tailored for UPSC preparation. Saras analyzes trends, identifies key topics, and helps you focus where it truly matters.',
        features: [
          {
            icon: 'img-isaras/ic-4.png',
            title: 'Smart Question Categorization',
            desc: 'Questions organized by year, subject, and difficulty level.',
          },
          {
            icon: 'img-isaras/ic-5.png',
            title: 'AI Insights & Explanations',
            desc: 'Get detailed, UPSC-aligned reasoning for every answer.',
          },
          {
            icon: 'img-isaras/ic-6.png',
            title: 'Adaptive Practice Mode',
            desc: 'Practice based on your strengths, weaknesses, and progress.',
          },
          {
            icon: 'img-isaras/ic-7.png',
            title: 'Trend-based Analysis',
            desc: 'Spot recurring topics and evolving patterns across years.',
          },
        ],
        image: 'img-isaras/pyqs.png',
      },
    },
    {
      title: 'Current Affairs',
      mobileTitle: 'Current Affairs',
      content: {
        heading: (
          <>
            Your Daily <span className="text-primary-500">UPSC-ready News Companion.</span>
          </>
        ),
        description:
          'Stay updated with AI-curated current affairs tailored for UPSC. From government policies to global developments - Saras summarizes, analyzes, and connects every event to the syllabus you\'re preparing for.',
        features: [
          {
            icon: 'img-isaras/ic-8.png',
            title: 'Daily Curated Headlines',
            desc: 'Focused, exam-relevant updates.',
          },
          {
            icon: 'img-isaras/ic-9.png',
            title: 'Syllabus-linked Insights',
            desc: 'Understand where each topic fits.',
          },
          {
            icon: 'img-isaras/ic-10.png',
            title: 'AI-powered Analysis',
            desc: 'Get clarity on causes, impacts, and implications.',
          },
        ],
        image: 'img-isaras/current-affairs.png',
      },
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="bg-white dark:bg-background-6 pt-20 lg:pt-20 xl:pt-24 sm:pb-36 pb-14 xl:pb-24 overflow-hidden"
    >
      <figure
        className="absolute w-[700px] h-[700px] sm:w-[900px] sm:h-[900px] lg:w-[1100px] lg:h-[1100px] rotate-[-597deg] top-[520px] left-1/2 -translate-x-1/2 select-none pointer-events-none"
      >
        <img src={getAssetUrl('images/gradient/gradient-3.png')} alt="" className="size-full object-cover" />
      </figure>
      <div className="main-container">
        <div className="text-center">
          <h2 ref={titleRef} className="mb-3">
            AI-powered <span className="text-primary-500 inline-block font-semibold">I, Saras</span> Ecosystem
          </h2>
          <p ref={descRef} className="mb-8 lg:max-w-2xl mx-auto">
            With I, Saras, you can chat, learn, and practice in one unified AI-powered environment - from doubt solving
            to personalized test prep and real-time current affairs analysis.
          </p>
        </div>

        <div className="tab-mobile flex items-center justify-start flex-wrap lg:hidden gap-4 mb-14 lg:mb-16 sm:max-w-lg sm:mx-auto">
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`px-3.5 py-2 min-w-16 cursor-pointer text-tagline-2 font-medium border border-stroke-2 dark:border-stroke-7 rounded-full dark:bg-background-7 ${
                activeTab === index
                  ? 'text-secondary dark:text-accent bg-background-1'
                  : 'text-secondary/60 dark:text-accent/60'
              }`}
            >
              {tab.mobileTitle}
            </button>
          ))}
        </div>

        <div
          ref={tabBarRef}
          role="tablist"
          className="tab-bar hidden lg:flex justify-center items-center border-b border-stroke-2 dark:border-stroke-6 mb-14 lg:mb-14 relative"
        >
          <div ref={activeTabBarRef} className="active-tab-bar"></div>
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`py-3 cursor-pointer focus-visible:outline-0 px-10 -mb-px ${
                activeTab === index
                  ? 'text-secondary dark:text-accent'
                  : 'text-secondary/60 dark:text-accent/60'
              }`}
              data-state={activeTab === index ? 'selected' : ''}
            >
              <span className="text-tagline-1 font-medium">{tab.title}</span>
            </button>
          ))}
        </div>

        {tabs.map((tab, index) => (
          <div
            key={index}
            ref={index === 0 ? tabContent1Ref : index === 1 ? tabContent2Ref : tabContent3Ref}
            className={`tab-content ${activeTab === index ? '' : 'hidden'}`}
            data-display="flex"
          >
            <div className="flex flex-col justify-between lg:flex-row items-start gap-y-14 gap-x-24 w-full">
              <div className="flex-1 lg:max-w-full sm:max-w-lg sm:mx-auto">
                <h2 className="mb-3 lg:text-heading-2 text-heading-4">{tab.content.heading}</h2>
                <p className="mb-6 xl:mb-8 lg:max-w-md">{tab.content.description}</p>
                <ul className="space-y-1.5 mb-7 xl:mb-14">
                  {tab.content.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-4 list-none py-2">
                      <span>
                        <figure className="size-10 overflow-hidden mx-auto">
                          <img src={getAssetUrl(feature.icon)} alt="" className="size-full object-cover" />
                        </figure>
                      </span>
                      <div>
                        <strong className="text-tagline-1 font-medium text-secondary dark:text-accent">
                          {feature.title}
                        </strong>
                        <p className="text-secondary/60 text-tagline-2 font-normal dark:text-accent/60">
                          {feature.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-1 lg:max-w-full sm:max-w-lg sm:mx-auto">
                <div className="flex items-center justify-center">
                  <figure className={index === 0 ? 'lg:inline-block' : 'tab-item-image'}>
                    <img src={getAssetUrl(tab.content.image)} alt={tab.title} className="w-fit object-cover" />
                  </figure>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default EcosystemSection

