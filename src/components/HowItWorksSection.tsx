import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Step } from '../types'
import StepCard from './StepCard'
import { getAssetUrl } from '../utils/getAssetUrl'

const STEPS: Step[] = [
  {
    title: 'Login',
    subtitle: 'Start your journey with a click.',
    description:
      'Sign in to your Saras dashboard and unlock access to India\'s first AI-powered UPSC preparation ecosystem - built to simplify your learning path.',
    image: 'img-isaras/step-1.png',
    gradient: 'images/gradient/gradient-32.png',
    gradientClass: 'top-[-62%] md:-top-[85%] left-[-48%] md:-left-[68%] -z-10 rotate-[312deg] opacity-50 md:size-[800px] size-[500px]',
  },
  {
    title: 'Choose Exam & Subject',
    subtitle: 'Learn what matters the most.',
    description:
      'Select your UPSC stage and subjects to get personalized study material, curated question sets, and AI-recommended topics aligned to your syllabus.',
    image: 'img-isaras/step-2.png',
    gradient: 'images/gradient/gradient-33.png',
    gradientClass: 'top-[-127%] md:-top-[130%] left-[-103%] md:-left-[79%] size-[800px] md:size-[1000px] -z-10 rotate-[255deg] opacity-50',
  },
  {
    title: 'Chat with AI Mentor',
    subtitle: 'Get instant answers & guidance.',
    description:
      'Ask any UPSC-related question - from static topics to current affairs. Your AI Mentor provides detailed explanations, insights, and follow-up resources in seconds.',
    image: 'img-isaras/step-3.png',
    gradient: 'images/gradient/gradient-34.png',
    gradientClass: 'top-[-127%] md:-top-[130%] left-[-107%] md:-left-[88%] size-[800px] md:size-[1000px] -z-10 rotate-[240deg] opacity-50',
  },
  {
    title: 'Practice & Learn at Your Pace',
    subtitle: 'Reinforce. Review. Repeat.',
    description:
      'Test your understanding with adaptive MYQ and PYQ. Get real-time feedback, track your improvement, and stay exam-ready - anytime, anywhere.',
    image: 'img-isaras/step-4.png',
    gradient: 'images/gradient/gradient-9.png',
    gradientClass: 'top-[-143%] md:-top-[117%] left-[-72%] md:-left-[37%] size-[1000px] -z-10 rotate-[245deg] opacity-50',
  },
]

const HowItWorksSection = () => {
  const sectionRef = useScrollAnimation({ delay: 0.2 })
  const titleRef = useScrollAnimation({ delay: 0.2 })
  const descRef = useScrollAnimation({ delay: 0.3 })

  return (
    <section id="hiw" className="py-[50px] md:py-[80px] lg:py-[100px] relative" aria-label="Hero section">
      <figure
        ref={sectionRef}
        className="cta-gradient absolute top-0 md:top-1/3 left-1/2 -translate-x-1/2 max-w-[90vw] md:max-w-4xl lg:max-w-5xl -translate-y-1/2 md:-translate-y-3/5 rotate-[255deg] -z-10 select-none pointer-events-none overflow-hidden"
      >
        <img
          src={getAssetUrl('images/gradient/gradient-23.png')}
          alt=""
          className="w-full h-auto max-w-none opacity-50"
        />
      </figure>
      <div className="main-container">
        <div className="grid grid-cols-12 xl:gap-12 gap-y-12 items-start">
          <div className="col-span-12 xl:col-span-6 lg:sticky lg:top-28 lg:h-screen lg:flex lg:items-center">
            <div className="space-y-7 xl:text-left text-center w-full">
              <div className="space-y-3">
                <h2 ref={titleRef} className="max-w-2xl w-full mx-auto">
                  How it Works
                </h2>
                <p ref={descRef} className="max-w-xl">
                  Prepare smarter in four simple steps. <br /> From login to personalized AI mentorship - I, Saras will
                  make UPSC learning seamless, interactive, and efficient.
                </p>
              </div>
            </div>
          </div>
          <div className="col-span-12 xl:col-span-6 flex justify-center">
            <div className="stack-cards js-stack-cards xl:max-w-full max-w-3xl xl:mx-0 mx-auto">
              {STEPS.map((step, index) => (
                <StepCard key={index} step={step} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorksSection

