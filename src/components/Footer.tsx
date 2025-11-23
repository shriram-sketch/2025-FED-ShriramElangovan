import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { getAssetUrl } from '../utils/getAssetUrl'

const Footer = () => {
  const rightGradientRef = useScrollAnimation({
    direction: 'right',
    offset: 400,
    delay: 0.4,
    duration: 0.8,
  })

  const leftGradientRef = useScrollAnimation({
    direction: 'left',
    offset: 400,
    delay: 0.4,
    duration: 0.8,
  })

  const footerInfoRef = useScrollAnimation({ delay: 0.3 })
  const companyRef = useScrollAnimation({ delay: 0.4 })
  const legalRef = useScrollAnimation({ delay: 0.6 })
  const copyrightRef = useScrollAnimation({ delay: 0.7, offset: 10, start: 'top 105%' })

  return (
    <footer className="bg-secondary dark:bg-background-8 relative overflow-hidden">
      <figure
        ref={rightGradientRef}
        className="pointer-events-none select-none absolute w-[550px] h-[550px] -top-[17%] md:-top-[25%] xl:-top-[32%] -right-3/4 md:-right-1/3 lg:-right-1/5 xl:-right-[9%] bg-top-right rotate-[-30deg]"
      >
        <img
          className="size-full object-cover object-top"
          src={getAssetUrl('images/gradient/gradient-31.png')}
          alt=""
        />
      </figure>
      <figure
        ref={leftGradientRef}
        className="pointer-events-none select-none absolute w-[728px] h-[728px] md:w-[870px] md:h-[870px] -bottom-[33%] md:-bottom-[60%] xl:-bottom-[77%] -left-3/4 md:-left-1/2 lg:-left-2/5 xl:-left-1/3 2xl:-left-1/5"
      >
        <img
          className="size-full object-bottom"
          src={getAssetUrl('images/gradient/gradient-2.png')}
          alt=""
        />
      </figure>
      <div className="main-container px-5">
        <div className="grid grid-cols-12 xl:pt-20 gap-x-0 gap-y-16 pt-16 pb-12 justify-between">
          <div className="col-span-12 xl:col-span-6">
            <div ref={footerInfoRef} className="max-w-lg">
              <figure>
                <img src={getAssetUrl('img-isaras/t-2-white.svg')} alt="" />
              </figure>
              <p className="text-accent/60 font-normal text-tagline-1 mt-4 mb-2">
                Your AI Mentor for UPSC Success.
              </p>
              <p className="text-accent/60 font-normal text-tagline-1 mt-4 mb-7">
                Learn, practice, and grow smarter with our AI-driven UPSC preparation ecosystem — powered by intelligent learning and continuous feedback.
              </p>
              <div className="flex items-center gap-3">
                <a href="https://www.facebook.com/people/I-Saras/61554945903034/" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                  <span className="sr-only">Facebook</span>
                  <img className="size-6" src={getAssetUrl('images/icons/facebook.svg')} alt="Facebook" />
                </a>
                <div className="h-6 w-px bg-stroke-1/20"></div>
                <a href="https://www.instagram.com/i_saras_ai/" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                  <span className="sr-only">Instagram</span>
                  <img className="size-6" src={getAssetUrl('images/icons/instagram.svg')} alt="Instagram" />
                </a>
                <div className="h-6 w-px bg-stroke-1/20"></div>
                <a href="https://x.com/I_Saras_AI" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                  <span className="sr-only">X</span>
                  <img className="" src={getAssetUrl('img-isaras/x.svg')} alt="X" />
                </a>
                <div className="h-6 w-px bg-stroke-1/20"></div>
                <a href="https://www.linkedin.com/company/89921620/admin/feed/posts/" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                  <span className="sr-only">LinkedIn</span>
                  <img className="size-6" src={getAssetUrl('images/icons/linkedin.svg')} alt="LinkedIn" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-span-12 xl:col-span-6 grid grid-cols-12 gap-x-0 gap-y-8">
            <div className="col-span-12 md:col-span-4">
              <div ref={companyRef} className="space-y-8">
                <p className="sm:text-heading-6 text-tagline-1 font-normal text-primary-50">Company</p>
                <ul className="sm:space-y-5 space-y-3">
                  <li>
                    <Link to="/about" className="footer-link">About Us</Link>
                  </li>
                  <li>
                    <a href="#contact" className="footer-link">Contact Us</a>
                  </li>
                  <li>
                    <a href="#faq" className="footer-link">FAQ</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-span-12 md:col-span-4">
              <div ref={legalRef} className="space-y-8">
                <p className="sm:text-heading-6 text-tagline-1 font-normal text-primary-50">
                  Legal Policies
                </p>
                <ul className="sm:space-y-5 space-y-3">
                  <li>
                    <Link to="/terms-and-conditions" className="footer-link">Terms & Conditions</Link>
                  </li>
                  <li>
                    <a href="#" className="footer-link">Privacy Policy</a>
                  </li>
                  <li>
                    <a href="#" className="footer-link">Refund Policy</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-6 pb-24 text-center relative">
          <div className="footer-divider absolute top-0 left-0 right-0 w-0 origin-center mx-auto h-px bg-accent/10 dark:bg-stroke-4/10"></div>
          <p
            ref={copyrightRef}
            className="text-tagline-1 font-normal text-primary-50"
            data-ns-animate
            data-delay="0.7"
            data-offset="10"
            data-start="top 105%"
          >
            © 2025 Aramporul Info Tech Pvt.Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

