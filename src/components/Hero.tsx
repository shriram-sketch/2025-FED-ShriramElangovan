import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { getAssetUrl } from '../utils/getAssetUrl'

const Hero = () => {
  const badgeRef = useScrollAnimation<HTMLSpanElement>({ delay: 0.1 })
  const titleRef = useScrollAnimation<HTMLHeadingElement>({ delay: 0.2 })
  const descRef = useScrollAnimation<HTMLParagraphElement>({ delay: 0.3 })
  const cta1Ref = useScrollAnimation<HTMLLIElement>({ delay: 0.3, direction: 'left', offset: 50 })
  const cta2Ref = useScrollAnimation<HTMLLIElement>({ delay: 0.5, direction: 'left', offset: 50 })
  const imageRef = useScrollAnimation<HTMLDivElement>({ delay: 0.7, instant: true })
  const feature1Ref = useScrollAnimation<HTMLLIElement>({ delay: 0.4 })
  const feature2Ref = useScrollAnimation<HTMLLIElement>({ delay: 0.5 })
  const feature3Ref = useScrollAnimation<HTMLLIElement>({ delay: 0.6 })
  const feature4Ref = useScrollAnimation<HTMLLIElement>({ delay: 0.6 })
  const feature5Ref = useScrollAnimation<HTMLLIElement>({ delay: 0.6 })

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="scene"
      className="relative bg-white dark:bg-background-8 z-0 sm:pb-0 pb-14 lg:-mb-12 md:-mb-10 overflow-hidden"
    >
      <figure
        className="absolute size-[700px] sm:size-[900px] lg:size-[1100px] rotate-[-597deg] top-[250px] left-1/2 -translate-x-1/2 select-none pointer-events-none z-1"
      >
        <img
          src={getAssetUrl('images/gradient/gradient-37.png')}
          alt=""
          className="size-full object-cover animate-rotate-slow"
        />
      </figure>

      <figure className="absolute h-full w-full hero-bg-overlay-light dark:hero-bg-overlay-dark"></figure>

      <video
        className="w-full h-full absolute -top-[220px] left-0 scale-100 object-cover object-center z-[-1] min-h-[100vh] dark:hidden block"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={getAssetUrl('video/tube-4.mp4')} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="relative sm:pt-[230px] pt-[160px] pb-[140px] max-[641px]:pb-16 max-[426px]:pb-10 z-10">
        <div className="main-container text-center relative z-30">
          <span
            ref={badgeRef}
            className="badge badge-purple-v2 mb-5"
          >
            Where Aspiration meets Intelligence
          </span>
          <h1
            ref={titleRef}
            className="font-semibold mb-4"
          >
            Your <span className="hero-text-gradient hero-text-color-2 block">AI Mentor</span> for
            <br className="hidden md:block" />
            <span className="hero-text-gradient hero-text-color-2 block">UPSC Success</span>
          </h1>
          <p
            ref={descRef}
            className="max-w-[588px] mx-auto mb-10 md:mb-14"
          >
            Chat, Learn & Practice with india's largest first-stage AI Mentor
          </p>
          <ul className="flex flex-col md:flex-row gap-4 mb-9 md:mb-11 lg:mb-14 max-md:w-full md:w-auto mx-auto md:mx-0 justify-center">
            <li ref={cta1Ref}>
              <a
                href="#"
                className="btn btn-primary hover:btn-white-dark dark:hover:btn-white btn-lg md:btn-xl w-full md:w-auto mx-auto md:mx-0"
              >
                <span>Ask Saras</span>
              </a>
            </li>
            <li ref={cta2Ref}>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('contact')
                }}
                className="btn btn-white hover:btn-primary dark:btn-white-dark btn-lg md:btn-xl w-full md:w-auto mx-auto md:mx-0"
              >
                <span>Try Free Now</span>
              </a>
            </li>
          </ul>

          <div
            ref={imageRef}
            className="relative max-w-5xl mx-auto rounded-2xl sm:rounded-3xl overflow-hidden p-2 sm:p-3 bg-background-3 dark:bg-background-7 sm:max-w-md sm:mx-auto"
            style={{
              backgroundImage: `url('${getAssetUrl('images/gradient/gradient-44.png')}') !important`,
              backgroundSize: 'auto !important',
            }}
          >
            <img
              src={getAssetUrl('img-isaras/dashboard-ai-isaras.png')}
              alt=""
              className="w-full h-full object-cover rounded-xl sm:rounded-2xl"
            />
          </div>

          <ul className="flex flex-wrap lg:gap-10 items-center justify-center gap-8 lg:mt-20 mt-4">
            <li ref={feature1Ref} className="flex gap-3 items-center">
              <span className="bg-green dark:bg-accent/10 rounded-full size-[18px] flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path
                    d="M4.31661 7.25605L9.74905 1.92144C10.0836 1.5959 10.0836 1.0697 9.74905 0.744158C9.41446 0.418614 8.87363 0.418614 8.53904 0.744158L3.7116 5.49012L1.46096 3.28807C1.12636 2.96253 0.585538 2.96253 0.250945 3.28807C-0.0836483 3.61362 -0.0836483 4.13982 0.250945 4.46536L3.1066 7.25605C3.27347 7.41841 3.49253 7.5 3.7116 7.5C3.93067 7.5 4.14974 7.41841 4.31661 7.25605Z"
                    fill="white"
                  />
                </svg>
              </span>
              <p>Ask, Chat, and Learn</p>
            </li>
            <li ref={feature2Ref} className="flex gap-3 items-center">
              <span className="bg-green dark:bg-accent/10 rounded-full size-[18px] flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path
                    d="M4.31661 7.25605L9.74905 1.92144C10.0836 1.5959 10.0836 1.0697 9.74905 0.744158C9.41446 0.418614 8.87363 0.418614 8.53904 0.744158L3.7116 5.49012L1.46096 3.28807C1.12636 2.96253 0.585538 2.96253 0.250945 3.28807C-0.0836483 3.61362 -0.0836483 4.13982 0.250945 4.46536L3.1066 7.25605C3.27347 7.41841 3.49253 7.5 3.7116 7.5C3.93067 7.5 4.14974 7.41841 4.31661 7.25605Z"
                    fill="white"
                  />
                </svg>
              </span>
              <p>Current Affairs</p>
            </li>
            <li ref={feature3Ref} className="flex gap-3 items-center">
              <span className="bg-green dark:bg-accent/10 rounded-full size-[18px] flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path
                    d="M4.31661 7.25605L9.74905 1.92144C10.0836 1.5959 10.0836 1.0697 9.74905 0.744158C9.41446 0.418614 8.87363 0.418614 8.53904 0.744158L3.7116 5.49012L1.46096 3.28807C1.12636 2.96253 0.585538 2.96253 0.250945 3.28807C-0.0836483 3.61362 -0.0836483 4.13982 0.250945 4.46536L3.1066 7.25605C3.27347 7.41841 3.49253 7.5 3.7116 7.5C3.93067 7.5 4.14974 7.41841 4.31661 7.25605Z"
                    fill="white"
                  />
                </svg>
              </span>
              <p>Prelims & Mains PYQ Practice</p>
            </li>
            <li ref={feature4Ref} className="flex gap-3 items-center">
              <span className="bg-green dark:bg-accent/10 rounded-full size-[18px] flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path
                    d="M4.31661 7.25605L9.74905 1.92144C10.0836 1.5959 10.0836 1.0697 9.74905 0.744158C9.41446 0.418614 8.87363 0.418614 8.53904 0.744158L3.7116 5.49012L1.46096 3.28807C1.12636 2.96253 0.585538 2.96253 0.250945 3.28807C-0.0836483 3.61362 -0.0836483 4.13982 0.250945 4.46536L3.1066 7.25605C3.27347 7.41841 3.49253 7.5 3.7116 7.5C3.93067 7.5 4.14974 7.41841 4.31661 7.25605Z"
                    fill="white"
                  />
                </svg>
              </span>
              <p>Mock Tests</p>
            </li>
            <li ref={feature5Ref} className="flex gap-3 items-center">
              <span className="bg-green dark:bg-accent/10 rounded-full size-[18px] flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path
                    d="M4.31661 7.25605L9.74905 1.92144C10.0836 1.5959 10.0836 1.0697 9.74905 0.744158C9.41446 0.418614 8.87363 0.418614 8.53904 0.744158L3.7116 5.49012L1.46096 3.28807C1.12636 2.96253 0.585538 2.96253 0.250945 3.28807C-0.0836483 3.61362 -0.0836483 4.13982 0.250945 4.46536L3.1066 7.25605C3.27347 7.41841 3.49253 7.5 3.7116 7.5C3.93067 7.5 4.14974 7.41841 4.31661 7.25605Z"
                    fill="white"
                  />
                </svg>
              </span>
              <p>Prepare at Your Own Pace</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Hero

