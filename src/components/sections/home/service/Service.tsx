"use client"
import { useGSAP } from "@gsap/react"
import { ServiceCard } from "./ServiceCard"
import { serviceCardAnimation } from "@/app/animations/serviceCardAnimation"
import { useRef } from "react"



const services = [
  {
    title: "STRATEGY",
    id: 1,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="w-full h-full"><path fill="currentColor" d="M10 0h10v10H10zM0 10h10v10H0z"></path></svg>

    ),
    services: [
      "Animation Strategy",
      "Motion Planning",
      "Storyboarding",
      "Visual Flow",
      "Content Rhythm",
    ],
    description:
      "We develop comprehensive strategies that form the foundation of successful digital products. From market research and competitor analysis to user flow optimization and concept development, we ensure every project starts with a solid strategic foundation.",
  },
  {
    title: "DESIGN",
    id: 2,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20" aria-hidden="true" className="w-full h-full"><path d="M20 0H6v2h2v4h2v2h2v2h2V8h2V6h2V2h2V0ZM6 10v2H4v2H2v4H0v2h14v-2h-2v-4h-2v-2H8v-2H6Z" fill="currentColor"></path></svg>

    ),
    services: [
      "Creative Direction",
      "UI Design",
      "UX Flow",
      "Motion Design",
      "Brand Identity",
    ],
    description:
      "Our design expertise spans from corporate websites to comprehensive design systems. We create visually stunning, accessible designs that not only look great but also drive business results and provide exceptional user experiences.",
  },
  {
    title: "Animation",
    id: 3,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20" aria-hidden="true" className="w-full h-full"><path fill="currentColor" fillRule="evenodd" d="M0 0h20v20H0V0Zm4 16v-2H2V6h2V4h2V2h8v2h2v2h2v8h-2v2h-2v2H6v-2H4Z" clipRule="evenodd"></path></svg>
    ),
    services: [
      "Scroll Animation",
      "SVG Motion",
      "ThreeJS Shaders",
      "Text Effects",
      "Smooth Transitions",
    ],
    description:
      "We bring designs to life with cutting-edge development techniques. From custom Webflow development and advanced animations to accessible coding and technical SEO, we build digital products that perform flawlessly across all devices.",
  },
]

export function Service() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    serviceCardAnimation();
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="">
      {/* Header */}
      <div className="service-container  container h-screen bg-stone-100 relative overflow-hidden max-lg:h-auto max-lg:overflow-visible max-lg:px-4 max-lg:py-10">
        <div className="absolute top-8 left-8 right-8 flex justify-between items-start z-10 max-lg:static max-lg:flex-col max-lg:gap-3">
          <h1 className="text-4xl font-bold text-foreground">Service</h1>
          <p className="text-lg text-foreground max-w-md text-right font-medium max-lg:text-left">
            When everything is the same, it is the greatest opportunity to be different.
          </p>
        </div>

        {/* Main Content - 3 Large Cards */}
        <div className=" h-full w-full flex items-center justify-center px-8 py-20 mt-10 max-lg:h-auto max-lg:mt-0 max-lg:px-0 max-lg:pt-8 max-lg:pb-0 lg:max-[1439.98px]:mt-0 lg:max-[1439.98px]:pt-28 lg:max-[1439.98px]:pb-8">
          <div className="cards-flip-container grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-9 w-full h-full items-center max-[1439.98px]:justify-items-center max-lg:h-auto md:max-lg:grid-cols-2 lg:max-[1439.98px]:grid-cols-3 lg:max-[1439.98px]:gap-6">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                {...service}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
