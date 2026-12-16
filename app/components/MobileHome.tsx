"use client"
import { useEffect, useRef, useState } from "react"
import { ArrowRight, ChevronDown, Menu, Search, X, Smartphone, Play, Phone, Mail, MapPin, Star, Facebook, Instagram, Linkedin, Youtube } from "lucide-react"
import AylaLogo from "./AylaLogo"
import { hrefs, nav, mega, INDEX } from "./SiteHeader"

const slides = [
  { img: "/assets/hero/m-marina.jpg", a: "Marina", b: "Village", p: "Waterfront dining, shops and cafés along the Ayla Marina boardwalk.", href: "/marina-village" },
  { img: "/assets/hero/m-stay.jpg", a: "Stay", b: "at Ayla", p: "Beachfront hotel rooms and marina residences, a short walk from the sea.", href: "/stay" },
  { img: "/assets/hero/m-play.jpg", a: "Play", b: "at Ayla", p: "Golf, beach clubs, wake park and adventures for the whole family.", href: "/play" },
  { img: "/assets/hero/m-live.jpg", a: "Live", b: "at Ayla", p: "Waterfront residences with the marina, beach and golf on your doorstep.", href: "/live" },
]
const BODY = "Body copy goes here — one or two sentences of intro for this section. Replace with real words once the content is written."
const stay = [
  { n: "Hyatt Regency", img: "/assets/stay-us/hyatt.jpg", href: "/hyatt-regency" },
  { n: "Pulse", img: "/assets/stay-us/pulse.jpg", href: "/stay" },
  { n: "Cloud7", img: "/assets/stay-us/cloud7.jpg", href: "/stay" },
]
const play = [
  { n: "Water", img: "/assets/playat/water.jpg" }, { n: "Land", img: "/assets/playat/land.jpg" }, { n: "Family", img: "/assets/playat/family.jpg" },
  { n: "Adventure", img: "/assets/playat/adventure.jpg" }, { n: "Shop", img: "/assets/playat/shop.jpg" },
]
const live = [
  { n: "Azure Beach Apartments", img: "/assets/live/azure.jpg", href: "/azure-beach" },
  { n: "Golf Residences", img: "/assets/live/golf.jpg", href: "/live" },
  { n: "Island Apartments", img: "/assets/live/island.jpg", href: "/live" },
]
const stack = [
  { n: "Marina Village", img: "/assets/stack/marina-village.jpg", ctas: [["Berth enquiry", "/marina"], ["Marina Village", "/marina-village"]] },
  { n: "Dine", img: "/assets/stack/dine.jpg", ctas: [["Explore Dine", "/dine"]] },
  { n: "Beach Clubs", img: "/assets/stack/beach-club.jpg", ctas: [["Explore Beach", "/beach-clubs"]] },
]
const events = [
  { img: "/assets/4832270e23473a056a719250ca0b381a.jpg", d: "12 Nov", c: "Category · Location" },
  { img: "/assets/c4a023d5c6e76ebbeba11c362135d2e9.jpg", d: "24 Nov", c: "Category · Location" },
  { img: "/assets/whatson-fire.png", d: "3 Dec", c: "Category" },
  { img: "/assets/2882b24b799ca7a4515f17d6e845880f.jpg", d: "15 Dec", c: "Category · Location" },
]

function MenuAcc({ open, setOpen, onGo }: { open: string | null; setOpen: (n: string | null) => void; onGo: () => void }) {
  return (
    <ul className="mh-acc">
      {nav.map(n => {
        const m = mega[n]
        const links = m ? m.groups.flatMap(g => g.links) : []
        const on = open === n
        return (
          <li key={n} className={on ? "on" : ""}>
            {m ? (
              <button type="button" aria-expanded={on} aria-controls={"mh-sub-" + n} onClick={() => setOpen(on ? null : n)}><span>{n}</span><ChevronDown size={22} strokeWidth={1.6} aria-hidden="true" /></button>
            ) : (
              <a href={hrefs[n] || "#"} onClick={onGo}><span>{n}</span><ArrowRight size={20} strokeWidth={1.6} aria-hidden="true" /></a>
            )}
            {m && (
              <div id={"mh-sub-" + n} className="mh-sub" role="region" aria-hidden={!on}>
                <ul>
                  <li><a href={hrefs[n] || "#"} onClick={onGo} tabIndex={on ? 0 : -1}>All {n}</a></li>
                  {links.map(([l, h]) => <li key={l}><a href={h} onClick={onGo} tabIndex={on ? 0 : -1}>{l}</a></li>)}
                </ul>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default function MobileHome() {
  const [i, setI] = useState(0)
  const [menu, setMenu] = useState(false)
  const [sub, setSub] = useState<string | null>(null)
  const [solid, setSolid] = useState(false)
  const [q, setQ] = useState("")
  const [acc, setAcc] = useState<string | null>(null)
  const [ok, setOk] = useState(false)
  const tx = useRef(0)
  useEffect(() => { const t = setTimeout(() => setI(n => (n + 1) % slides.length), 5000); return () => clearTimeout(t) }, [i])
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40)
    f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f)
  }, [])
  useEffect(() => { document.documentElement.classList.toggle("mh-lock", menu); if (!menu) { setSub(null); setQ("") } }, [menu])
  const ql = q.trim().toLowerCase()
  const res = ql ? INDEX.filter(r => (r.t + " " + r.tag + " " + r.k).toLowerCase().includes(ql)).slice(0, 8) : []
  const go = () => setMenu(false)
  return (
    <div id="m-page">
      <header className={"mh" + (solid || menu ? " solid" : "")}>
        <a href="/" className="mh-logo" aria-label="Ayla home"><AylaLogo width={92} /></a>
        <button className="mh-btn" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu(v => !v)}>{menu ? <X size={26} strokeWidth={1.6} /> : <Menu size={26} strokeWidth={1.6} />}</button>
      </header>
      <div className={"mh-menu" + (menu ? " on" : "")} aria-hidden={!menu} {...(!menu ? { inert: "" as unknown as boolean } : {})}>
        <label className="mh-search"><Search size={20} strokeWidth={1.6} aria-hidden="true" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search Ayla Oasis" aria-label="Search Ayla Oasis" />{q && <button type="button" aria-label="Clear" onClick={() => setQ("")}><X size={18} /></button>}</label>
        {ql ? (
          <ul className="mh-res">{res.length ? res.map(r => <li key={r.t}><a href={r.h} onClick={go}><span>{r.t}</span><em>{r.tag}</em></a></li>) : <li className="none">No results for “{q.trim()}”</li>}</ul>
        ) : <MenuAcc open={sub} setOpen={setSub} onGo={go} />}
        <div className="mh-menu-ft"><span>EN / AR</span><a href="/contact" onClick={go}>Contact</a></div>
      </div>

      <section className="mh-hero" aria-roledescription="carousel" aria-label="Ayla Oasis highlights" onTouchStart={e => { tx.current = e.touches[0].clientX }} onTouchEnd={e => { const d = e.changedTouches[0].clientX - tx.current; if (Math.abs(d) > 40) setI(n => (n + (d < 0 ? 1 : slides.length - 1)) % slides.length) }}>
        {slides.map((s, n) => <img key={s.img} className={n === i ? "on" : ""} src={s.img} alt="" {...(n > 0 ? { loading: "lazy" as const } : {})} />)}
        <div className="mh-hero-in">
          {slides.map((s, n) => (
            <div key={s.a} className={"mh-ht" + (n === i ? " on" : "")} aria-hidden={n !== i}>
              <h1><span>{s.a}</span> <em>{s.b}</em></h1>
              <p>{s.p}</p>
              <a className="mh-pill" href={s.href} tabIndex={n === i ? 0 : -1}>Explore<ArrowRight size={18} /></a>
            </div>
          ))}
        </div>
        <div className="mh-pg" role="tablist" aria-label="Banner slides">{slides.map((_, n) => <button key={n} role="tab" aria-selected={n === i} aria-label={"Slide " + (n + 1)} className={n === i ? "on" : n < i ? "done" : ""} onClick={() => setI(n)}><i /></button>)}</div>
      </section>

      <section className="mh-sec mh-intro">
        <h2>Ayla Oasis, <em>Seaside Living Reinvented</em></h2>
        <video src="/assets/v/v-oasis.mp4" autoPlay muted loop playsInline aria-label="Ayla Oasis seaside video" />
        <p>In Ayla Oasis Aqaba, Jordan. A dream conceived, the destination sculpted out of the coast of Aqaba and dedicated to inspiring lives by delivering a blend of art, music, sports, well-being, recreation and entertainment activities. Check out Ayla Oasis’s magic!</p>
        <div className="mh-awards">{[1, 2, 3, 4].map(n => <img key={n} src={`/assets/awards/award-${n}.png`} alt={`Ayla award ${n}`} loading="lazy" />)}</div>
        <a className="mh-map" href="/plan-your-visit"><img src="/assets/location-map.jpg" alt="Illustrated map of Ayla, Aqaba" loading="lazy" /></a>
      </section>

      <section className="mh-sec mh-stay">
        <h2>Stay <em>with Us</em></h2>
        <p className="mh-lead">{BODY}</p>
        <div className="mh-rail">{stay.map(s => (
          <a key={s.n} className="mh-card" href={s.href}><span className="mh-img"><img src={s.img} alt="" loading="lazy" /><b className="mh-pill sm">Explore More</b></span><h3>{s.n}</h3></a>
        ))}</div>
        <a className="mh-pill out" href="/stay">Link to Stay Page<ArrowRight size={18} /></a>
      </section>

      <section className="mh-sec mh-play dark">
        <h2>Play at Ayla</h2>
        <div className="mh-rail">{play.map(s => (
          <a key={s.n} className="mh-card" href="/play"><span className="mh-img"><img src={s.img} alt="" loading="lazy" /></span><h3>{s.n}</h3></a>
        ))}</div>
        <a className="mh-pill out light" href="/play">All Activities<ArrowRight size={18} /></a>
      </section>

      <section className="mh-sec mh-live">
        <h2>Live Your <em>Ayla</em></h2>
        {live.map(s => (
          <article key={s.n} className="mh-lcard"><a className="mh-img wide" href={s.href}><img src={s.img} alt="" loading="lazy" /></a><h3>{s.n}</h3><p>{BODY}</p><a className="mh-pill sm out" href={s.href}>Explore<ArrowRight size={16} /></a></article>
        ))}
      </section>

      <section className="mh-stack" aria-label="Marina, dining and beach">
        {stack.map(s => (
          <article key={s.n} className="mh-scard"><img src={s.img} alt="" loading="lazy" /><div><h2>{s.n}</h2><p>{BODY}</p><div className="mh-ctas">{s.ctas.map(([l, h], k) => <a key={l} className={"mh-pill sm" + (k ? " ghost" : "")} href={h}>{l}</a>)}</div></div></article>
        ))}
      </section>

      <section className="mh-duo" aria-label="Weddings and events">
        {[["Weddings @ Ayla", "/assets/v/v-wedding.mp4", "/weddings"], ["Events", "/assets/v/v-events-home.mp4", "/events"]].map(([t, v, h]) => (
          <article key={t}><video src={v} autoPlay muted loop playsInline aria-hidden="true" /><div className="tint" /><div className="in"><h3>{t}</h3><p>{BODY}</p><a className="mh-pill sm" href={h}>{t}</a></div></article>
        ))}
      </section>

      <section className="mh-sec mh-wo">
        <div className="mh-wo-h"><h2>What’s On</h2><a href="/whats-on">See All Offers</a></div>
        <div className="mh-rail">{events.map((e, k) => (
          <a key={k} className="mh-ev" href="/whats-on"><span className="mh-img"><img src={e.img} alt="" loading="lazy" /></span><small>{e.d} · {e.c}</small><h3>Event Title Goes Here</h3><p>Short event description goes here.</p></a>
        ))}</div>
      </section>

      <section className="mh-sec mh-feat">
        <h2>As Featured In</h2>
        <ul>{[1, 2, 3, 4, 5, 6].map(n => <li key={n}><img src={`/assets/logos/logo-${n}.svg`} alt={`Featured publication logo ${n}`} loading="lazy" /></li>)}</ul>
      </section>

      <footer className="mh-ft">
        <div className="mh-ft-news">
          <span className="lbl">Newsletter</span>
          <h2>Stay in the <em>Loop</em></h2>
          <p>{BODY}</p>
          <form onSubmit={e => { e.preventDefault(); setOk(true); e.currentTarget.reset() }}><input type="email" required placeholder="Your email address" aria-label="Email address" autoComplete="email" /><button type="submit" aria-label="Subscribe"><ArrowRight size={20} /></button></form>
          {ok && <p className="ok" role="status">Thanks, you’re on the list.</p>}
        </div>
        <div className="mh-ft-app">
          <div className="mh-app-top"><img src="/assets/ayla-app.jpg" alt="Hand holding a phone showing the Ayla app home screen" loading="lazy" /><div><span className="lbl">Get the Ayla App</span><h2>Ayla in Your <em>Pocket</em></h2><p>Book, explore and plan your stay from your phone.</p></div></div>
          <div className="mh-stores"><a href="#"><Smartphone size={18} />App Store</a><a href="#"><Play size={18} />Google Play</a></div>
        </div>
        <div className="mh-ft-accs">
          <div className="mh-tabs" role="tablist">{(["About", "Media"] as const).map(t => <button key={t} type="button" role="tab" aria-selected={acc === t} aria-expanded={acc === t} className={acc === t ? "on" : ""} onClick={() => setAcc(acc === t ? null : t)}><span>{t}</span><ChevronDown size={18} strokeWidth={1.8} aria-hidden="true" /></button>)}</div>
          {([["About", [["About Ayla", "/"], ["Sustainability", "/sustainability"], ["Careers", "#"], ["Contact", "/contact"]]], ["Media", [["Service Charge", "#"], ["News", "/news"], ["Blogs", "/news"], ["FAQs", "/faqs"]]]] as [string, [string, string][]][]).map(([t, ls]) => (
            <ul key={t} className={"mh-panel" + (acc === t ? " on" : "")} aria-hidden={acc !== t}>{ls.map(([l, h]) => <li key={l}><a href={h} tabIndex={acc === t ? 0 : -1}>{l}</a></li>)}</ul>
          ))}
        </div>
        <ul className="mh-contact">
          <li><Phone size={18} /><a href="tel:+96232094000">+962 3 209 4000</a></li>
          <li><Mail size={18} /><a href="mailto:info@ayla.com.jo">info@ayla.com.jo</a></li>
          <li><MapPin size={18} /><address>Al Farouq Street, Al Nakheel Area, Aqaba, P.O. Box 2303, 77110 Jordan</address></li>
        </ul>
        <div className="mh-reviews"><a href="#"><Star size={16} />Review Us on Google</a><a href="#"><Star size={16} />Tripadvisor</a></div>
        <div className="mh-ft-bot"><span>© 2026 Ayla</span><a href="/terms">Terms</a><a href="/privacy">Privacy</a>
          <ul aria-label="Social media"><li><a href="#" aria-label="Facebook"><Facebook size={18} /></a></li><li><a href="#" aria-label="Instagram"><Instagram size={18} /></a></li><li><a href="#" aria-label="LinkedIn"><Linkedin size={18} /></a></li><li><a href="#" aria-label="YouTube"><Youtube size={18} /></a></li></ul></div>
      </footer>
    </div>
  )
}
