import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { PricingPlan } from '../types'
import PricingCard from './PricingCard'
import { getAssetUrl } from '../utils/getAssetUrl'

const PLANS: Omit<PricingPlan, 'ref'>[] = [
    {
      title: 'Free Trial',
      subtitle: 'Best for First-Time Explorers',
      price: '0.00',
      period: 'First Month Only',
      buttonText: 'Start 1-Month Free Trial',
      buttonClass: 'btn-white dark:btn-white-dark hover:btn-secondary dark:hover:btn-white',
      note: 'Free for the first month. Auto-renews at ₹500/month unless cancelled',
      description: 'Try all premium features for 30 days. No payment required.',
      features: [
        'Doubt clearance – up to 20 queries',
        '20 Prelims practice tests',
        'Current Affairs Analysis (daily updates)',
        'AI chat for instant UPSC help',
        'Topic recommendations',
      ],
      delay: 0.6,
    },
    {
      title: 'Annual Subscription',
      subtitle: 'Perfect for Serious Aspirants',
      price: '5000.00',
      period: '₹5000 / Year (Save ₹1000)',
      buttonText: 'Join for a Year & Save ₹1000',
      buttonClass: 'btn-primary dark:btn-accent hover:btn-white-v2 dark:hover:btn-white-dark',
      badge: 'Save 16%',
      note: 'Cancel anytime — no hidden fees.',
      description: 'One-time payment for uninterrupted UPSC preparation.',
      features: [
        'Unlimited doubt clearance',
        'Unlimited Prelims test sets',
        'Current Affairs analysis (full access)',
        'Detailed AI feedback on performance',
        'Topic recommendations and personalized tips',
      ],
      delay: 0.7,
      featured: true,
    },
    {
      title: 'Monthly Subscription',
      subtitle: 'Ideal for Consistent Learners',
      price: '500.00',
      period: 'Month',
      buttonText: 'Continue Learning for ₹500/month',
      buttonClass: 'btn-white dark:btn-white-dark hover:btn-secondary dark:hover:btn-white',
      note: 'Cancel anytime — no hidden fees.',
      description: 'After your free trial, continue with full access.',
      features: [
        'Unlimited doubt clearance',
        'Unlimited Prelims test sets',
        'Current Affairs analysis (full access)',
        'Detailed AI feedback on performance',
        'Topic recommendations and personalized tips',
      ],
      delay: 0.6,
    },
]

const PricingSection = () => {
  const sectionRef = useScrollAnimation({ delay: 0.1, direction: 'up', offset: 200 })
  const badgeRef = useScrollAnimation({ delay: 0.2 })
  const titleRef = useScrollAnimation({ delay: 0.3 })
  const descRef = useScrollAnimation({ delay: 0.3 })

  // refs for pricing cards
  const plan1Ref = useScrollAnimation({ delay: 0.6 })
  const plan2Ref = useScrollAnimation({ delay: 0.7 })
  const plan3Ref = useScrollAnimation({ delay: 0.6 })

  const planRefs = [plan1Ref, plan2Ref, plan3Ref]

  return (
    <section
      id="pricing"
      className="pt-14 md:pt-16 lg:pt-[88px] xl:pt-[100px] pb-14 md:pb-16 lg:pb-[88px] xl:pb-[100px] max-2xl:px-4"
    >
      <div className="relative overflow-hidden max-w-7xl bg-black rounded-2xl md:rounded-3xl mx-auto py-16 md:py-20 px-5 md:px-10 flex flex-col gap-16">
        <figure
          ref={sectionRef}
          data-ns-animate
          data-delay="0.1"
          data-direction="up"
          data-offset="200"
          className="select-none pointer-events-none absolute hidden md:block md:-top-[600px] lg:-top-[500px] left-1/2 -translate-x-1/2 rotate-[28deg] max-w-7xl w-full h-full"
        >
          <img src={getAssetUrl('images/gradient/gradient-14.png')} alt="" className="w-full h-full object-cover" />
        </figure>
        <div className="flex relative flex-col items-center text-center">
          <span ref={badgeRef} className="badge badge-blur text-ns-green mb-5">
            Pricing
          </span>
          <h2 ref={titleRef} className="max-w-2xl mx-auto mb-8 text-white px-4">
            Choose the Plan that Fits <span className="text-primary">Your UPSC Journey.</span>
          </h2>
          <p ref={descRef} className="max-w-xl text-white">
            Start free, learn smart, and scale your preparation with I, Saras your AI mentor for UPSC success.
          </p>
        </div>
        <div className="relative px-5 sm:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-8">
            {PLANS.map((plan, index) => (
              <PricingCard key={index} plan={plan} index={index} ref={planRefs[index]} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PricingSection

