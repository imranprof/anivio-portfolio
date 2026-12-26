import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const serviceCardAnimation = () => {
  const mm = gsap.matchMedia()

  mm.add("(min-width: 1024px)", () => {
    const cards = gsap.utils.toArray<HTMLElement>(".flip-card")
    const innerCards = gsap.utils.toArray<HTMLElement>(".flip-card-inner")

    // continuous move animation
    const tlr = gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0 });

    tlr.to(cards[0], { y: 15, duration: 1, ease: "none" })
      .to(cards[1], { y: 15, duration: 1, ease: "none" }, "<.4")
      .to(cards[2], { y: 15, duration: 1, ease: "none" }, "<-.4")

    // section 3 card animation
    gsap.timeline({
      scrollTrigger: {
        trigger: ".service-container",
        start: "top top",
        endTrigger: ".cards-flip-container",
        end: "top top-=800",
        pin: true,
      }
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".cards-flip-container",
        start: "top 50%",
        end: "top top-=500",
        scrub: true
      }
    });
    gsap.set(cards[0], { scale: .4, xPercent: 120, rotation: -10 });
    gsap.set(cards[1], { scale: .4 });
    gsap.set(cards[2], { scale: .4, xPercent: -120, rotation: 15 });

    tl.from(cards[0], { yPercent: -125, duration: 5 })
      .from(cards[1], { yPercent: -125, duration: 5 }, "<.2")
      .from(cards[2], { yPercent: -125, duration: 5 }, "<.3")

      .to(cards[0], { scale: 1, duration: 5 }, "<2")
      .to(cards[1], { scale: 1, duration: 5 }, "<")
      .to(cards[2], { scale: 1, duration: 5 }, "<")

      .to(cards[0], { rotation: 0, duration: 3 })
      .to(cards[2], { rotation: 0, duration: 3 }, "<")

      .to(cards[0], { xPercent: 0, duration: 3 })
      .to(cards[2], { xPercent: 0, duration: 3 }, "<")

      .to(innerCards[0], { rotationY: 180, duration: 3 }, "<")
      .to(innerCards[1], { rotationY: 180, duration: 3 }, "<")
      .to(innerCards[2], { rotationY: 180, duration: 3 }, "<")
  })
}