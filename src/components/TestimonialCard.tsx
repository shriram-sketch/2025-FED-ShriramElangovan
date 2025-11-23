import { Testimonial } from '../types'

interface Props {
  testimonial: Testimonial
}

const TestimonialCard = ({ testimonial }: Props) => {
  return (
    <div className="bg-background-1/90 hover:bg-white dark:bg-background-5 dark:hover:bg-background-8 hover:shadow-1 transition-colors duration-300 rounded-2xl p-8 min-w-80 max-w-80 shrink-0 w-full">
      <p className="text-wrap">{testimonial.text}</p>
      <div className="my-8 h-px w-full bg-stroke-4 dark:bg-stroke-8"></div>
      <div>
        <div className="flex items-center gap-3">
          <figure className="size-12 rounded-full overflow-hidden">
            <img
              src={testimonial.image}
              alt=""
              className="h-full w-full bg-linear-[156deg,#83E7EE_2.92%,#C6F56F_91%]"
            />
          </figure>
          <div>
            <h3 className="text-tagline-1 font-medium text-secondary dark:text-accent">{testimonial.name}</h3>
            <p className="text-tagline-2 text-secondary/60 font-normal dark:text-accent/60">{testimonial.role}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestimonialCard

