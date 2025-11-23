import { Step } from '../types'
import { getAssetUrl } from '../utils/getAssetUrl'

interface Props {
  step: Step
}

const StepCard = ({ step }: Props) => {
  return (
    <div className="stack-cards__item js-stack-cards__item p-2 relative rounded-2xl z-20 flex items-center justify-center sm:max-w-md max-w-full sm:mx-0 mx-auto w-full overflow-hidden">
      <figure className={`absolute pointer-events-none ${step.gradientClass} select-none`}>
        <img src={getAssetUrl(step.gradient)} alt="" />
      </figure>
      <div className="relative z-10 p-8 rounded-xl sm:max-w-md max-w-full w-full space-y-6 bg-white dark:bg-black">
        <div className="space-y-1">
          <h5 className="mb-2">
            <span className="text-primary-500">{step.title}</span>
          </h5>
          <p className="text-heading-4 text-secondary dark:text-accent">{step.subtitle}</p>
          <p>{step.description}</p>
        </div>
        <figure className="max-w-sm w-full rounded-2xl overflow-hidden">
          <img src={getAssetUrl(step.image)} alt="" className="md:max-h-80 md:min-h-80 dark:hidden block" />
        </figure>
      </div>
    </div>
  )
}

export default StepCard
