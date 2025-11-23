import { forwardRef } from 'react'
import { PricingPlan } from '../types'
import { getAssetUrl } from '../utils/getAssetUrl'

interface Props {
  plan: PricingPlan
  index: number
}

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
    <rect width="20" height="20" rx="10" fill="" className="fill-secondary dark:fill-accent/80" />
    <path
      d="M9.31661 13.7561L14.7491 8.42144C15.0836 8.0959 15.0836 7.5697 14.7491 7.24416C14.4145 6.91861 13.8736 6.91861 13.539 7.24416L8.7116 11.9901L6.46096 9.78807C6.12636 9.46253 5.58554 9.46253 5.25095 9.78807C4.91635 10.1136 4.91635 10.6398 5.25095 10.9654L8.1066 13.7561C8.27347 13.9184 8.49253 14 8.7116 14C8.93067 14 9.14974 13.9184 9.31661 13.7561Z"
      fill=""
      className="fill-white dark:fill-background-8"
    />
  </svg>
)

const PricingCard = forwardRef<HTMLDivElement, Props>(({ plan }, ref) => {
  return (
    <div
      ref={ref}
      className={
        plan.featured
          ? `p-2 rounded-2xl bg-[url("${getAssetUrl('images/home-page-32/price-bg.png')}")] bg-no-repeat bg-center bg-cover max-w-sm w-full mx-auto`
          : 'bg-background-3 dark:bg-background-7 p-8 rounded-2xl max-w-sm w-full mx-auto'
      }
      style={
        plan.featured
          ? {
              backgroundImage: `url('${getAssetUrl('images/gradient/gradient-11.png')}') !important`,
              backgroundSize: 'auto !important',
            }
          : {}
      }
    >
      <div className={plan.featured ? 'bg-white dark:bg-black p-5 md:p-8 rounded-xl' : ''}>
        {plan.badge && (
          <div className="flex justify-end -mt-3 mb-2.5">
            <span className="-mr-4 bg-ns-green text-background-8 py-1.5 px-3 rounded-full font-normal capitalize">
              {plan.badge}
            </span>
          </div>
        )}
        <h3 className="mb-2 font-normal text-heading-5">{plan.title}</h3>
        <p className="mb-6 max-w-xs">{plan.subtitle}</p>
        <div className="price-month mb-7">
          <h4 className="text-heading-4 font-normal">
            ₹<span>{plan.price}</span>
          </h4>
          <p className="text-secondary dark:text-accent">{plan.period}</p>
        </div>
        <a href="#" className={`btn btn-md ${plan.buttonClass} w-full block mb-2 before:content-none first-letter:uppercase`}>
          {plan.buttonText}
        </a>
        <p className="mb-8 text-sm italic">
          {plan.note}
        </p>
        <h4 className="mb-5 mt-2 font-normal text-heading-5">{plan.description}</h4>
        <ul className="relative list-none space-y-2.5">
          {plan.features.map((feature, fIndex) => (
            <li key={fIndex} className="flex items-center gap-2.5">
              <CheckIcon />
              <span className="text-secondary dark:text-accent/80 font-normal text-tagline-1">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
})

PricingCard.displayName = 'PricingCard'

export default PricingCard

