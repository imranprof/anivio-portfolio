"use client"

import { useEffect, useRef, useState } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const EMAIL = "imranpers@gmail.com"
const WORDS = ["Let’s talk", "Web animation", "Frontend", "Backend"]

export function ContactOutro() {
  const rootRef = useRef<HTMLElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [time, setTime] = useState("")
  const [status, setStatus] = useState("Copy email")

  // Live clock. Starts empty so server and browser render the same HTML
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
    const update = () => setTime(format.format(new Date()))
    update()
    const id = setInterval(update, 1000)
    return () => {
      clearInterval(id)
      clearTimeout(timer.current)
    }
  }, [])

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(rootRef)

      // Marquee follows the scroll direction
      const loop = gsap.to(q(".co-track"), { xPercent: -50, duration: 20, ease: "none", repeat: -1 })
      loop.totalTime(loop.duration() * 100) // headroom so it can also run backwards

      ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          gsap.fromTo(loop, { timeScale: self.direction * 4 }, { timeScale: self.direction, duration: 0.8, overwrite: true })
        },
      })

      // Email letters rise in
      gsap.from(q(".co-letter"), {
        yPercent: 110,
        duration: 0.8,
        ease: "power4.out",
        stagger: 0.03,
        scrollTrigger: { trigger: q(".co-email")[0], start: "top 95%" },
      })
    })
  }, { scope: rootRef })

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setStatus("Copied ✓")
    } catch {
      setStatus("Couldn’t copy")
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus("Copy email"), 2000)
  }

  return (
    <section ref={rootRef} className="font-poppin overflow-hidden pb-20">
      <div className="overflow-hidden border-y border-border py-8" aria-hidden="true">
        <div className="co-track flex w-max whitespace-nowrap">
          {[...WORDS, ...WORDS].map((word, i) => (
            <span key={i} className="flex items-center text-[clamp(40px,8vw,120px)] font-semibold">
              <span className="px-8">{word}</span>✦
            </span>
          ))}
        </div>
      </div>

      <div className="px-6 pt-24 text-center">
        <a href={`mailto:${EMAIL}`} aria-label={EMAIL} className="co-email inline-flex overflow-hidden text-[clamp(20px,6vw,90px)] font-semibold leading-tight">
          {EMAIL.split("").map((letter, i) => (
            <span key={i} className="co-letter inline-block" aria-hidden="true">
              <span className="inline-block transition-transform duration-300 hover:-translate-y-2">{letter}</span>
            </span>
          ))}
        </a>

        <div className="mt-10">
          <button type="button" onClick={copyEmail} aria-live="polite" className="rounded-full border border-primary px-8 py-3 font-medium transition-transform duration-300 hover:scale-105 active:scale-95">
            {status}
          </button>
        </div>

        <p className="mt-10 text-muted-foreground">
          Dhaka, Bangladesh · <span className="tabular-nums">{time}</span>
        </p>
      </div>
    </section>
  )
}