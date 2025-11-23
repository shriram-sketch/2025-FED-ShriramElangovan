export interface Testimonial {
  text: string
  name: string
  role: string
  image: string
}

export interface Feature {
  title: string
  description: string
  image: string
  delay: number
  className: string
  ref?: React.RefObject<HTMLDivElement>
}

export interface Step {
  title: string
  subtitle: string
  description: string
  image: string
  gradient: string
  gradientClass: string
}

export interface PricingPlan {
  title: string
  subtitle: string
  price: string
  period: string
  buttonText: string
  buttonClass: string
  note: string
  description: string
  features: string[]
  delay: number
  badge?: string
  featured?: boolean
}

export interface FAQItem {
  question: string
  answer: string
}

export interface Partner {
  name: string
  logo: string
}

export interface NavLink {
  label: string
  href: string
}

export interface FooterLink {
  title: string
  links: { label: string; href: string }[]
}

export type AnimationDirection = 'up' | 'down' | 'left' | 'right'

export interface ScrollAnimationConfig {
  direction?: AnimationDirection
  offset?: number
  delay?: number
  duration?: number
  instant?: boolean
  start?: string
  end?: string
}

