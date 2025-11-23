import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { getAssetUrl } from '../utils/getAssetUrl'

const PartnersSection = () => {
  const sectionRef = useScrollAnimation({ delay: 0.7, offset: 120 })
  const titleRef = useScrollAnimation({ delay: 0.3 })
  const descRef = useScrollAnimation({ delay: 0.4 })
  const logosRef = useScrollAnimation({ delay: 0.2 })

  const partners = [
    { name: 'SISFS', logo: 'img-isaras/sisfs-logo.png', alt: 'SISFS logo' },
    { name: 'IIML EIC', logo: 'img-isaras/IIML-EIC-logo.png', alt: 'IIML EIC logo' },
    { name: 'AWS', logo: 'img-isaras/aws-logo.png', alt: 'AWS logo' },
  ]

  return (
    <section className="my-14 md:my-20 lg:my-24 w-4/5 2xl:max-w-7xl rounded-3xl mx-auto py-16 px-10 md:px-20 bg-white dark:bg-background-6 relative z-10 md:min-h-56 overflow-hidden">
      <div
        ref={sectionRef}
        className="absolute select-none pointer-events-none bottom-[-206px] sm:-bottom-[150px] max-md:w-[400px] max-md:h-[500px] left-[-17%] sm:left-[40%] -translate-x-1/2 md:-bottom-[-20%] w-full h-full -rotate-[96deg] sm:-rotate-[30deg] -z-10"
      >
        <img src={getAssetUrl('images/gradient/gradient-16.png')} alt="" className="w-[115%] h-[224%]" />
      </div>
      <div className="text-center relative z-10 w-fit mx-auto">
        <h2 ref={titleRef} className="mb-3">
          Partners & Supporters
        </h2>
        <p ref={descRef} className="lg:max-w-2xl mx-auto mb-14">
          Building a smarter tomorrow, hand in hand with our partners.
        </p>
      </div>
      <aside className="main-container relative mt-16 lg:mt-16 z-10" aria-label="Our Clients">
        <div
          ref={logosRef}
          className="flex items-center flex-wrap md:flex-nowrap justify-center gap-4 md:gap-x-4 lg:gap-x-8"
          role="list"
        >
          {partners.map((partner, index) => (
            <figure key={index} role="listitem" className={index === 0 ? 'lg:min-w-36 lg:ml-8' : 'lg:min-w-36'}>
              <img src={getAssetUrl(partner.logo)} alt="" className="lg:w-auto inline-block dark:hidden" />
            </figure>
          ))}
        </div>
      </aside>
    </section>
  )
}

export default PartnersSection

