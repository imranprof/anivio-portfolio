"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { FaLinkedin, FaGithub, FaXTwitter, FaArrowRight } from "react-icons/fa6"
import { CiMail } from "react-icons/ci"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const EMAIL = "imranpers@gmail.com"

// TODO: replace "#" with your real profile links
const SOCIALS = [
  { label: "GitHub", href: "#", Icon: FaGithub },
  { label: "LinkedIn", href: "#", Icon: FaLinkedin },
  { label: "Twitter", href: "#", Icon: FaXTwitter },
]

const FIELDS = [
  { name: "firstName", label: "First Name", type: "text", placeholder: "John", half: true },
  { name: "lastName", label: "Last Name", type: "text", placeholder: "Doe", half: true },
  { name: "email", label: "Email Address", type: "email", placeholder: "john@example.com", half: false },
] as const

const HEADING = "Ready to collaborate?"

const fieldClass =
  "block w-full rounded-none border-0 border-b border-border bg-transparent px-0 shadow-none text-lg focus-visible:ring-0 focus-visible:ring-offset-0"

// Line that draws across the field while it has focus
const FocusLine = () => (
  <span className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-focus-within:scale-x-100" />
)

const emptyForm = { firstName: "", lastName: "", email: "", message: "" }

export function ContactForm() {
  const [formData, setFormData] = useState(emptyForm)
  const [submitted, setSubmitted] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(rootRef)

      // Heading words rise out of a mask
      gsap.from(q(".cf-word"), {
        yPercent: 110,
        duration: 1,
        ease: "power4.out",
        stagger: 0.08,
        scrollTrigger: { trigger: q(".cf-heading")[0], start: "top 85%" },
      })

      // Form rows and contact blocks appear one after another
      for (const group of [".cf-form", ".cf-info"]) {
        gsap.from(q(`${group} .cf-item`), {
          y: 50,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: q(group)[0], start: "top 85%" },
        })
      }

      // Divider draws in
      gsap.from(q(".cf-divider"), {
        scaleX: 0,
        transformOrigin: "left",
        duration: 1.4,
        ease: "power3.inOut",
        scrollTrigger: { trigger: q(".cf-divider")[0], start: "top 90%" },
      })
    })

    // Magnetic hover, only for devices with a mouse
    mm.add("(hover: hover) and (prefers-reduced-motion: no-preference)", () => {
      const cleanups = gsap.utils.toArray<HTMLElement>(".cf-magnet", rootRef.current).map((el) => {
        const target = el.firstElementChild as HTMLElement
        const x = gsap.quickTo(target, "x", { duration: 0.4, ease: "power3" })
        const y = gsap.quickTo(target, "y", { duration: 0.4, ease: "power3" })

        const move = (e: MouseEvent) => {
          const r = el.getBoundingClientRect()
          const strength = r.width > 200 ? 0.05 : 0.35
          x((e.clientX - r.left - r.width / 2) * strength)
          y((e.clientY - r.top - r.height / 2) * strength)
        }
        const leave = () => { x(0); y(0) }

        el.addEventListener("mousemove", move)
        el.addEventListener("mouseleave", leave)
        return () => {
          el.removeEventListener("mousemove", move)
          el.removeEventListener("mouseleave", leave)
        }
      })

      return () => cleanups.forEach((clean) => clean())
    })
  }, { scope: rootRef })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // Opens the visitor's email app with the message filled in
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const { firstName, lastName, email, message } = formData
    const subject = encodeURIComponent(`Portfolio enquiry from ${firstName} ${lastName}`)
    const body = encodeURIComponent(`${message}\n\n${firstName} ${lastName}\n${email}`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`

    setSubmitted(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div ref={rootRef} className="min-h-screen overflow-x-clip">
      {/* Contact Form Section */}
      <section className="bg-secondary/30 py-20 md:py-32">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="cf-heading text-4xl md:text-6xl font-bold mb-4">
              {HEADING.split(" ").map((word, i) => (
                <span key={i} className="inline-block overflow-hidden pb-2 align-bottom me-[0.25em]">
                  <span className="cf-word inline-block">{word}</span>
                </span>
              ))}
            </h2>
            <p className="text-lg text-muted-foreground">
              Tell me about your project and I&apos;ll get back to you.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="cf-form space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              {FIELDS.map((field) => (
                <div key={field.name} className={`cf-item ${field.half ? "" : "md:col-span-2"}`}>
                  <div className="group relative">
                    <label htmlFor={field.name} className="text-sm font-medium text-muted-foreground transition-colors group-focus-within:text-foreground">
                      {field.label}
                    </label>
                    <Input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      value={formData[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required
                      className={fieldClass}
                    />
                    <FocusLine />
                  </div>
                </div>
              ))}
            </div>

            <div className="cf-item">
              <div className="group relative">
                <label htmlFor="message" className="text-sm font-medium text-muted-foreground transition-colors group-focus-within:text-foreground">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  required
                  rows={5}
                  className={`${fieldClass} resize-none`}
                />
                <FocusLine />
              </div>
            </div>

            <div className="cf-item">
              <div className="cf-magnet">
                <div>
                  <Button
                    type="submit"
                    size="lg"
                    className="group w-full h-14 rounded-full overflow-hidden bg-primary hover:bg-primary/90 text-primary-foreground text-base"
                  >
                    <span className="relative block h-6 w-full overflow-hidden" aria-live="polite">
                      <span className={`absolute inset-0 flex items-center justify-center gap-3 transition-transform duration-500 ${submitted ? "-translate-y-full" : ""}`}>
                        Send Message
                        <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
                      </span>
                      <span className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ${submitted ? "" : "translate-y-full"}`} aria-hidden={!submitted}>
                        Opening your email app…
                      </span>
                    </span>
                  </Button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="cf-info max-w-6xl mx-auto px-6 py-20 md:py-32">
        <div className="cf-divider h-px w-full bg-border mb-16" />
        <div className="grid md:grid-cols-2 gap-12">
          <div className="cf-item">
            <h3 className="text-2xl font-bold mb-6">Other ways to reach me</h3>
            <div className="flex gap-4">
              <CiMail className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <p className="font-medium text-foreground">Email</p>
                <a href={`mailto:${EMAIL}`} className="relative text-accent after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100">
                  {EMAIL}
                </a>
              </div>
            </div>
          </div>

          <div className="cf-item">
            <h3 className="text-2xl font-bold mb-6">Follow me</h3>
            <div className="flex gap-4">
              {SOCIALS.map(({ label, href, Icon }) => (
                <div key={label} className="cf-magnet">
                  <a
                    href={href}
                    aria-label={label}
                    className="w-14 h-14 rounded-full bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}