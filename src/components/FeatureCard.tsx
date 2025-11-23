import { forwardRef } from 'react'
import { Feature } from '../types'
import { getAssetUrl } from '../utils/getAssetUrl'

interface Props {
  feature: Feature
  index: number
}

const FeatureCard = forwardRef<HTMLDivElement, Props>(({ feature, index }, ref) => {
  return (
    <div
      ref={ref}
      className={`${feature.className} p-6 rounded-2xl border-8 border-white dark:border-background-9 dark:bg-background-7 bg-background-1 space-y-6`}
    >
      <div className="space-y-1">
        <h5>{feature.title}</h5>
        <p>{feature.description}</p>
      </div>
      <figure className="w-full">
        <img
          src={getAssetUrl(feature.image)}
          alt=""
          className={`w-full object-cover rounded-2xl block dark:hidden ${
            index === 1 ? 'overflow-hidden' : ''
          }`}
        />
      </figure>
    </div>
  )
})

FeatureCard.displayName = 'FeatureCard'

export default FeatureCard

