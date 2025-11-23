import Header from '../components/Header'
import Footer from '../components/Footer'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { getAssetUrl } from '../utils/getAssetUrl'

const AboutUsPage = () => {
  const titleRef = useScrollAnimation({ delay: 0.2 })
  const badgeRef = useScrollAnimation({ delay: 0.2 })
  const headingRef = useScrollAnimation({ delay: 0.3 })
  const descRef = useScrollAnimation({ delay: 0.4 })
  const img1Ref = useScrollAnimation({ delay: 0.5 })
  const img2Ref = useScrollAnimation({ delay: 0.6 })
  const img3Ref = useScrollAnimation({ delay: 0.7 })
  const missionBadgeRef = useScrollAnimation({ delay: 0.1 })
  const missionTitleRef = useScrollAnimation({ delay: 0.2 })
  const missionDescRef = useScrollAnimation({ delay: 0.3 })

  return (
    <div className="bg-background-3 overflow-x-hidden">
      <Header />
      <main className="overflow-x-hidden">
        <section className="xl:pt-[180px] md:pt-42 sm:pt-36 pt-32 bg-background-3 dark:bg-background-7">
          <div className="main-container">
            <div className="text-center space-y-2 pb-0 lg:pb-[0px]">
              <h1 ref={titleRef} className="font-normal lg:text-heading-2">
                About us
              </h1>
            </div>
          </div>
        </section>

        <section className="pb-14 md:pb-16 lg:pb-20 xl:pb-24 pt-24">
          <div className="main-container space-y-14 md:space-y-16">
            <div className="space-y-3 text-center max-w-2xl mx-auto">
              <span ref={badgeRef} className="badge badge-cyan mb-5">
                Passion meets purpose
              </span>
              <h2 ref={headingRef}>
                I, Saras is defining the future landscape of business.
              </h2>
              <p ref={descRef}>
                In a rapidly evolving digital world, I, Saras stands at the forefront of innovation, transforming how
                businesses operate, connect, and grow. By delivering intelligent, scalable, and user-focused SaaS
                solutions,
              </p>
            </div>
            <article className="grid grid-cols-12 gap-y-8 justify-center gap-x-8">
              <div className="col-span-12 md:col-span-6 space-y-8">
                <figure
                  ref={img1Ref}
                  className="rounded-2xl overflow-hidden max-w-2xl"
                >
                  <img src={getAssetUrl('images/about-page-01/vision-1.png')} alt="" />
                </figure>
                <figure
                  ref={img2Ref}
                  className="rounded-2xl overflow-hidden max-w-2xl"
                >
                  <img src={getAssetUrl('images/about-page-01/vision-2.png')} alt="" />
                </figure>
              </div>
              <figure
                ref={img3Ref}
                className="col-span-12 md:col-span-6 rounded-2xl overflow-hidden max-w-2xl"
              >
                <img src={getAssetUrl('images/about-page-01/vision-3.png')} alt="" />
              </figure>
            </article>
          </div>
        </section>

        <section className="relative py-14 md:py-16 lg:py-20 xl:py-24">
          <div className="main-container">
            <div className="flex items-center flex-wrap lg:flex-nowrap gap-8 lg:gap-4 xl:gap-8">
              <div className="w-full lg:w-1/2">
                <span ref={missionBadgeRef} className="badge badge-cyan mb-5">
                  Our Mission
                </span>
                <div className="space-y-3 md:max-w-xl">
                  <h2 ref={missionTitleRef}>
                    To help teams work and grow with smart, secure software.
                  </h2>
                  <p ref={missionDescRef}>
                    We help companies turn messy workflows into manageable systems—one dashboard, one automation, one
                    insight at a time.
                  </p>
                </div>
              </div>
              <div className="flex-1 lg:max-w-full sm:max-w-lg sm:mx-auto">
                <div className="flex items-center justify-center">
                  <figure className="lg:inline-block">
                    <img src={getAssetUrl('img-isaras/ask-saras.png')} alt="" className="w-fit object-cover" />
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default AboutUsPage

