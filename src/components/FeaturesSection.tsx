import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Feature } from '../types'
import FeatureCard from './FeatureCard'
import { getAssetUrl } from '../utils/getAssetUrl'

const FEATURES: Omit<Feature, 'ref'>[] = [
    {
      title: 'Smarter than search',
      description:
        'No more information overload. Saras filters out unnecessary web clutter and delivers only what\'s relevant for your exam - precise, syllabus-focused, and time-saving.',
      image: 'img-isaras/smarter-than-search.png',
      delay: 0.4,
      className: 'col-span-12 md:col-span-6 lg:col-span-6',
    },
    {
      title: 'Smarter than ChatGPT',
      description:
        'No more generic responses. Saras understands UPSC patterns and provides accurate, syllabus-aligned answers tailored to your query - fact-checked, reliable, and exam-focused.',
      image: 'img-isaras/smarter-than-chatgpt.png',
      delay: 0.5,
        className:
        'col-span-12 md:col-span-6 lg:col-span-6 relative after:h-1/2 after:w-full after:absolute after:left-0 after:right-0 after:bottom-0 after:bg-gradient-to-t after:from-black/0 to-white rounded-br-2xl rounded-bl-2xl overflow-hidden',
    },
    {
      title: 'Study efficiently',
      description:
        'Stay focused with AI-driven study plans that adapt to your progress and help you concentrate on high-priority topics.',
      image: 'img-isaras/study-efficient.png',
      delay: 0.6,
      className: 'col-span-12 md:col-span-6 lg:col-span-4',
    },
    {
      title: 'Perform better',
      description:
        'Take AI-powered mock tests and get personalized feedback highlighting where to improve - so every study hour counts.',
      image: 'img-isaras/perform-better.png',
      delay: 0.6,
      className: 'col-span-12 md:col-span-6 lg:col-span-4',
    },
    {
      title: 'Stress Less',
      description:
        'Get 24x7 doubt resolution and continuous support. Your AI mentor is always available to clear concepts, boost confidence, and keep you exam-ready.',
      image: 'img-isaras/stress-less.png',
      delay: 0.6,
      className: 'col-span-12 md:col-span-6 md:col-start-4 lg:col-span-4 lg:col-start-auto',
    },
]

const FeaturesSection = () => {
  const sectionRef = useScrollAnimation({ delay: 0.2 })
  const titleRef = useScrollAnimation({ delay: 0.3 })
  const descRef = useScrollAnimation({ delay: 0.3 })

  // refs for each feature card
  const feature1Ref = useScrollAnimation({ delay: 0.4 })
  const feature2Ref = useScrollAnimation({ delay: 0.5 })
  const feature3Ref = useScrollAnimation({ delay: 0.6 })
  const feature4Ref = useScrollAnimation({ delay: 0.6 })
  const feature5Ref = useScrollAnimation({ delay: 0.6 })

  const featureRefs = [feature1Ref, feature2Ref, feature3Ref, feature4Ref, feature5Ref]

  return (
    <section
      id="features"
      className="pt-14 md:pt-16 lg:pt-[88px] xl:pt-[120px] pb-14 md:pb-16 lg:pb-[88px] xl:pb-[150px] bg-background-1 dark:bg-background-7 relative overflow-hidden"
    >
      <figure
        ref={sectionRef}
        className="cta-gradient absolute top-0 left-1/2 w-[600px] sm:w-[800px] md:w-[1000px] lg:w-[1140px] z-0 select-none pointer-events-none overflow-hidden"
        style={{ transform: 'translate(-50%, 10%) rotate(170deg)' }}
      >
        <img
          src={getAssetUrl('images/gradient/gradient-23.png')}
          alt=""
          className="w-full h-auto max-w-full"
        />
      </figure>
      <div className="main-container">
        <div className="text-center space-y-5 max-w-[650px] mx-auto mb-14">
          <div>
            <h2 ref={titleRef} className="mb-3">
              Why <span className="text-primary-500 font-semibold">I, Saras</span>
            </h2>
            <p ref={descRef} className="mb-8 lg:max-w-[696px] mx-auto">
              A smarter, faster, calmer way to prepare for UPSC
            </p>
          </div>
        </div>

        <div className="grid grid-cols-12 space-y-8 md:space-y-0 md:gap-8 mb-0 justify-center">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} ref={featureRefs[index]} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection

