"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const IMAGES = {
  portrait: "imgs/about/imran.jpeg",
  workspace: "https://picsum.photos/seed/imran-desk/900/1100",
  code: "https://picsum.photos/seed/imran-code/900/1100",
}

const INTRO =
  "I'm Imran Hossen, a software engineer from Dhaka. I focus on web animation, and I back it with solid frontend and backend experience, so the motion you see sits on code that works."

const STATS = [
  { value: 2, suffix: "+", label: "Years of professional experience" },
  { value: 700, suffix: "+", label: "Competitive programming problems solved" },
  { value: 40, suffix: "+", label: "Homepages in the Arolax theme I built features for" },
  { value: 3, suffix: "★", label: "Rating on CodeChef" },
]

const SERVICES = [
  {
    title: "Web Animation",
    text: "Scroll-driven storytelling, page transitions and WebGL image effects that stay smooth.",
    tools: ["GSAP", "ScrollTrigger", "Three.js"],
  },
  {
    title: "Frontend",
    text: "Responsive, cross-browser interfaces built with attention to performance.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Redux"],
  },
  {
    title: "Backend",
    text: "REST APIs, authentication, real-time messaging and database-backed features.",
    tools: ["Ruby on Rails", "PostgreSQL", "Redis", "JWT", "WebSockets"],
  },
]

const EXPERIENCE = [
  {
    period: "Nov 2024 – Dec 2025",
    role: "Frontend Developer",
    company: "Wealcoder",
    text: "Built features for the Arolax agency theme and the Animation Addons website. Fixed broken ScrollTrigger animations by refreshing trigger positions after data and images had loaded.",
  },
  {
    period: "2022 – 2023",
    role: "Full-Stack Developer",
    company: "Right Codes Solution",
    text: "Built a job-seeking platform end to end with Rails, PostgreSQL, JWT, OmniAuth and real-time chat. Designed and built new features for PickMyBrain, a paid knowledge-sharing platform.",
  },
  {
    period: "2017 – 2022",
    role: "BSc in Computer Science and Engineering",
    company: "Bangladesh University of Business and Technology",
    text: "Took 1st and 2nd place at BUBT IUPC programming contests.",
  },
]

const MARQUEE = ["GSAP", "Three.js", "Next.js", "TypeScript", "Tailwind CSS", "Ruby on Rails", "PostgreSQL", "Redis"]

const AboutBody = () => {
  const rootRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    // Visitors who prefer reduced motion get the plain, static page
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(rootRef)

      // 1. Intro words light up as you scroll
      gsap.fromTo(q(".about-word"), { opacity: 0.15 }, {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: q(".about-intro")[0], start: "top 80%", end: "bottom 55%", scrub: true },
      })

      // 2. Images wipe in from the bottom
      q(".about-reveal").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        })
      })

      // 3. Parallax inside each image frame
      q(".about-parallax").forEach((el) => {
        gsap.fromTo(el, { yPercent: -8 }, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        })
      })

      // 4. Numbers count up
      q(".about-count").forEach((el) => {
        const end = Number(el.dataset.value)
        const counter = { n: 0 }
        el.textContent = "0"
        gsap.to(counter, {
          n: end,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => { el.textContent = String(Math.round(counter.n)) },
          scrollTrigger: { trigger: el, start: "top 90%" },
        })
      })

      // 5. Blocks fade up
      q(".about-fade").forEach((el) => {
        gsap.from(el, {
          y: 60,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        })
      })

      // 6. Timeline line draws itself
      gsap.fromTo(q(".about-line"), { scaleY: 0 }, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: q(".about-timeline")[0], start: "top 70%", end: "bottom 70%", scrub: true },
      })

      // 7. Endless skill marquee
      gsap.to(q(".about-track"), { xPercent: -50, duration: 25, ease: "none", repeat: -1 })
    })
  }, { scope: rootRef })

  return (
    <div ref={rootRef} className="font-poppin overflow-x-clip">

      {/* Intro */}
      <section className="container grid gap-12 lg:grid-cols-[2fr_3fr] items-center py-28">
        <div className="about-reveal relative aspect-[4/5] overflow-hidden rounded-md">
          <Image src={IMAGES.portrait} alt="Imran Hossen" fill unoptimized className="about-parallax object-cover !h-[120%] !-top-[10%]" />
        </div>
        <p className="about-intro text-[clamp(28px,3.2vw,52px)] font-medium leading-[1.3]">
          {INTRO.split(" ").map((word, i) => (
            <span key={i} className="about-word">{word} </span>
          ))}
        </p>
      </section>

      {/* Stats */}
      <section className="container grid grid-cols-2 lg:grid-cols-4 gap-8 py-16 border-y border-primary/15">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <div className="font-sofia font-semibold text-[clamp(48px,6vw,96px)] tabular-nums">
              <span className="about-count" data-value={stat.value}>{stat.value}</span>{stat.suffix}
            </div>
            <p className="text-[16px] text-primary/80">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* What I do */}
      <section className="container py-28">
        <h2 className="about-fade text-[clamp(40px,6vw,90px)] font-semibold mb-14">What I Do</h2>
        <div className="grid gap-6 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <div key={service.title} className="about-fade">
              <div className="h-full rounded-md border border-primary/15 p-8 transition-transform duration-300 hover:-translate-y-2">
                <span className="font-sofia text-primary/60">0{i + 1}</span>
                <h3 className="text-[30px] font-semibold mt-10 mb-4">{service.title}</h3>
                <p className="text-[17px] text-primary/80 mb-8">{service.text}</p>
                <ul className="flex flex-wrap gap-2">
                  {service.tools.map((tool) => (
                    <li key={tool} className="rounded-full border border-primary/20 px-4 py-1 text-[14px]">{tool}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden py-10 border-y border-primary/15" aria-hidden="true">
        <div className="about-track flex w-max whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE].map((item, i) => (
            <span key={i} className="px-8 text-[clamp(36px,5vw,80px)] font-sofia font-semibold">{item} <span className="ps-12">✦</span></span>
          ))}
        </div>
      </div>

      {/* Journey */}
      <section className="container py-28">
        <h2 className="about-fade text-[clamp(40px,6vw,90px)] font-semibold mb-14">My Journey</h2>
        <div className="about-timeline relative ps-8 lg:ps-14">
          <div className="about-line absolute left-0 top-0 h-full w-[2px] bg-current origin-top" />
          {EXPERIENCE.map((job) => (
            <article key={job.company} className="about-fade grid gap-3 lg:grid-cols-[1fr_2fr] py-10 border-b border-primary/15">
              <span className="font-sofia text-[18px] text-primary/70">{job.period}</span>
              <div>
                <h3 className="text-[28px] font-semibold">{job.role}</h3>
                <p className="text-[18px] font-medium mb-3">{job.company}</p>
                <p className="text-[17px] text-primary/80 max-w-[650px]">{job.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Images */}
      <section className="container grid gap-6 sm:grid-cols-2 pb-28">
        {[IMAGES.workspace, IMAGES.code].map((src, i) => (
          <div key={src} className={`about-reveal relative aspect-[4/5] overflow-hidden rounded-md ${i ? "sm:mt-24" : ""}`}>
            <Image src={src} alt={i ? "Code on screen" : "My workspace"} fill unoptimized className="about-parallax object-cover !h-[120%] !-top-[10%]" />
          </div>
        ))}
      </section>

      {/* Call to action */}
      <section className="container about-fade text-center pb-32">
        <h2 className="text-[clamp(40px,7vw,110px)] font-semibold leading-tight">Let’s build something that moves</h2>
        <Link href="/contact" className="inline-block mt-10 rounded-full border border-primary px-10 py-4 text-[18px] font-medium transition-transform duration-300 hover:scale-105">
          Get in touch
        </Link>
      </section>
    </div>
  )
}

export default AboutBody