"use client"
import { useEffect, useState } from "react"
import SiteHeader from "./SiteHeader"

const slides = [
  { img: "/assets/hero/marina.jpg", a: "Marina", b: "Village", p: "Waterfront dining, shops and cafés along the Ayla Marina boardwalk.", href: "/marina-village", alt: "Aerial view of Ayla Marina and Marina Village" },
  { img: "/assets/hero/stay.jpg", a: "Stay", b: "at Ayla", p: "Beachfront hotel rooms and marina residences, a short walk from the sea.", href: "/stay", alt: "Balcony terrace overlooking the marina" },
  { img: "/assets/hero/play.jpg", a: "Play", b: "at Ayla", p: "Golf, beach clubs, wake park and adventures for the whole family.", href: "/play", alt: "Golfers on the Ayla Golf Club course" },
  { img: "/assets/hero/live.jpg", a: "Live", b: "at Ayla", p: "Waterfront residences with the marina, beach and golf on your doorstep.", href: "/live", alt: "Couple walking along the residences waterfront" },
]

export default function HeroBanner() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setI(n => (n + 1) % slides.length), 5000)
    return () => clearTimeout(t)
  }, [i])
  return (
    <>
      <SiteHeader />
      <section className="hb" aria-roledescription="carousel" aria-label="Ayla Oasis highlights" data-screen-label="Hero banner">
        {slides.map((s, n) => <img key={s.img} className={"hb-sl" + (n === i ? " on" : "")} src={s.img} alt={n === i ? s.alt : ""} {...(n > 0 ? { loading: "lazy" as const } : {})} />)}
        <div className="hb-c">
          {slides.map((s, n) => (
            <div key={s.a} className={"hb-t" + (n === i ? " on" : "")} aria-hidden={n !== i}>
              <h1><span>{s.a}</span><em className="sw-serif">{s.b}</em></h1>
              <div className="hb-s"><p>{s.p}</p><a className="hb-btn" href={s.href} tabIndex={n === i ? 0 : -1}>Explore<b aria-hidden="true">&rarr;</b></a></div>
            </div>
          ))}
        </div>
        <div className="hb-pg" role="tablist" aria-label="Banner slides">
          {slides.map((_, n) => <button key={n} role="tab" aria-selected={n === i} aria-label={"Slide " + (n + 1)} className={n === i ? "on" : n < i ? "done" : ""} onClick={() => setI(n)}><i /></button>)}
        </div>
      </section>
    </>
  )
}
