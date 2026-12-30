"use client"

import { ArrowDown } from "lucide-react"
import { useGSAP } from "@gsap/react"
import { useRef } from "react"
import { hasTextReveal } from "@/app/animations/hasTextReveal"


const AboutHero = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    hasTextReveal();
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="container flex flex-col font-poppin relative">

      <div className="flex flex-col items-center">
        <div className="flex justify-center items-center my-20 py-20">
          <span className="text-[18px] font-medium text-primary/80">Who I Am</span>
          <h1 className="has-text-reveal text-[clamp(64px,15vw,300px)] font-semibold px-4 md:px-[80px]" >
            About
          </h1>
          <span className="text-[18px] font-medium text-primary/80">What I Do</span>
        </div>
        <p className="text-[24px] lg:max-w-[420px] font-medium font-poppin text-center lg:absolute lg:bottom-0">
          I make websites move <br />
          <span className="font-sofia font-semibold">and keep them fast</span>
        </p>
      </div>
      <div className="hero_bottom text-center flex justify-between inner-container w-full mx-auto">
        <div className="flex justify-between items-center text-[18px] font-medium"> <ArrowDown className="pe-5 text-black h-10 w-10" /> Scroll To Explore </div>
        <a href="mailto:imranpers@gmail.com" className="text-[18px] font-semibold font-poppin flex items-center">imranpers@gmail.com</a>
      </div>
    </section>
  )
}

export default AboutHero