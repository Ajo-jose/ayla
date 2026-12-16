"use client"
import { useState, useRef, useEffect } from "react"
import type { ReactNode } from "react"
import { ArrowRight, X } from "lucide-react"

export const hrefs: Record<string, string> = { "Play": "/play", "Live": "/live", "Wedding & Events": "/weddings-events", "Stay": "/stay", "Dine": "/dine", "Ayla Golf Club": "/golf-club", "Marina Village": "/marina-village", "What's On": "/whats-on", "Plan your visit": "/plan-your-visit" }
export const nav = ["Stay", "Play", "Live", "Dine", "Ayla Golf Club", "Marina Village", "Wedding & Events", "What's On", "Plan your visit"]

type Group = { h: string; links: [string, string][] }
type Card = { t: string; label: string; img: string; href: string }
export const mega: Record<string, { groups: Group[]; cards: Card[] }> = {
  "Stay": { groups: [
    { h: "Hotels", links: [["Hyatt Regency Aqaba Ayla", "/hyatt-regency"], ["Cloud7 Residence", "/stay"], ["Pulse (coming soon)", "/stay"]] },
    { h: "Plan", links: [["Book your stay", "/stay"], ["Seasonal offers", "/whats-on"]] }],
    cards: [{ t: "Hyatt Regency", label: "Learn more", img: "/assets/2882b24b799ca7a4515f17d6e845880f.jpg", href: "/hyatt-regency" }, { t: "Stay & play offers", label: "View offers", img: "/assets/0eedfcae95800cf90c8e055d017aac34.jpg", href: "/whats-on" }] },
  "Play": { groups: [
    { h: "Water & adventure", links: [["Inflatable Water Park", "/play"], ["Cable Wake Park", "/play"], ["Diverse Divers", "/play"], ["Rise High Ropes", "/play"]] },
    { h: "Active", links: [["The Courts", "/play"], ["Cycling", "/play"], ["Feather Trail", "/play"], ["Rush Store", "/play"]] }],
    cards: [{ t: "What's On", label: "See events", img: "/assets/whatson-fire.png", href: "/whats-on" }, { t: "All activities", label: "Explore", img: "/assets/4832270e23473a056a719250ca0b381a.jpg", href: "/play" }] },
  "Live": { groups: [
    { h: "Residences", links: [["Overview", "/live"], ["Azure Beach Apartments", "/live"], ["Golf Residences", "/live"], ["Island Apartments", "/live"]] },
    { h: "Enquire", links: [["Book a viewing", "/live"], ["Contact sales", "/contact"]] }],
    cards: [{ t: "Golf Residences", label: "Learn more", img: "/assets/c4a023d5c6e76ebbeba11c362135d2e9.jpg", href: "/live" }, { t: "Latest news", label: "Read", img: "/assets/whatson-fire.png", href: "/news" }] },
  "Dine": { groups: [
    { h: "Eat & drink", links: [["Dining & Bars", "/dine"], ["Beach clubs", "/beach-clubs"], ["Book a table", "/dine"]] }],
    cards: [{ t: "Dining at Ayla", label: "Explore", img: "/assets/c4a023d5c6e76ebbeba11c362135d2e9.jpg", href: "/dine" }, { t: "Marina Village", label: "Learn more", img: "/assets/4832270e23473a056a719250ca0b381a.jpg", href: "/marina-village" }] },
  "Ayla Golf Club": { groups: [
    { h: "Play", links: [["Championship course", "/golf-club#courses"], ["Academy", "/golf-club#academy"], ["Book a tee time", "/golf-club#play"]] },
    { h: "Club", links: [["Membership", "/golf-club#membership"], ["Events & calendar", "/golf-club#calendar"], ["Enquire", "/golf-club#enquire"]] }],
    cards: [{ t: "Ayla Golf Club", label: "Learn more", img: "/assets/golf-tee.jpg", href: "/golf-club" }, { t: "Golf Residences", label: "Learn more", img: "/assets/c4a023d5c6e76ebbeba11c362135d2e9.jpg", href: "/live" }] },
  "Marina Village": { groups: [
    { h: "Eat & drink", links: [["Dining", "/marina-village#mv-dining"], ["Cafe & Treats", "/marina-village#mv-cafes"], ["Bars & Bites", "/marina-village#mv-bars"]] },
    { h: "Shop & explore", links: [["Fashion", "/marina-village#mv-fashion"], ["Entertainment & Adventure", "/marina-village#mv-ent"], ["Art & Culture", "/marina-village#mv-art"]] },
    { h: "Services & marina", links: [["Health & wellness", "/marina-village#mv-health"], ["Services", "/marina-village#mv-services"], ["Boats services", "/marina-village#mv-boats"], ["Berthing", "/marina"]] }],
    cards: [{ t: "Marina Village", label: "Learn more", img: "/assets/mv/abb718fa.jpg", href: "/marina-village" }, { t: "Berthing at Ayla Marina", label: "Berth enquiry", img: "/assets/4832270e23473a056a719250ca0b381a.jpg", href: "/marina" }] },
  "Wedding & Events": { groups: [
    { h: "Weddings", links: [["Weddings @ Ayla", "/weddings"], ["Venues + capacities", "/weddings"], ["Catering", "/weddings"]] },
    { h: "Events", links: [["Private Events", "/events"], ["Corporate Functions", "/events"], ["Recreational Activities", "/events"]] }],
    cards: [{ t: "Weddings", label: "Learn more", img: "/assets/2882b24b799ca7a4515f17d6e845880f.jpg", href: "/weddings" }, { t: "Events", label: "Learn more", img: "/assets/whatson-fire.png", href: "/events" }] },
  "What's On": { groups: [
    { h: "What's on", links: [["Offers", "/whats-on"], ["Happening @ Ayla", "/whats-on"], ["News & updates", "/news"]] }],
    cards: [{ t: "Featured offers", label: "View offers", img: "/assets/0eedfcae95800cf90c8e055d017aac34.jpg", href: "/whats-on" }, { t: "Latest news", label: "Read", img: "/assets/whatson-fire.png", href: "/news" }] },
  "Plan your visit": { groups: [
    { h: "Plan", links: [["Explore Ayla", "/plan-your-visit"], ["Interactive map", "/plan-your-visit"], ["Getting here", "/plan-your-visit"]] },
    { h: "About", links: [["Sustainability", "/sustainability"], ["FAQs", "/faqs"], ["Contact", "/contact"]] }],
    cards: [{ t: "Getting here", label: "Learn more", img: "/assets/location-map.jpg", href: "/plan-your-visit" }, { t: "Sustainability", label: "Read", img: "/assets/2882b24b799ca7a4515f17d6e845880f.jpg", href: "/sustainability" }] },
}
export const INDEX: { t: string; h: string; tag: string; k: string }[] = [
  { t: "Hyatt Regency Aqaba Ayla", h: "/hyatt-regency", tag: "Stay", k: "hotel rooms suites book" },
  { t: "Cloud7 Residence", h: "/stay", tag: "Stay", k: "apartments kitchenette family long stay" },
  { t: "The Pulse", h: "/stay", tag: "Stay", k: "social stay boardwalk music" },
  { t: "Inflatable Water Park", h: "/play", tag: "Play", k: "water kids family activities" },
  { t: "Cable Wake Park", h: "/play", tag: "Play", k: "wakeboard water sports" },
  { t: "Diverse Divers", h: "/play", tag: "Play", k: "diving scuba red sea" },
  { t: "Rise High Ropes", h: "/play", tag: "Play", k: "adventure ropes course" },
  { t: "The Courts", h: "/play", tag: "Play", k: "tennis padel sports" },
  { t: "Cycling", h: "/play", tag: "Play", k: "bike trail" },
  { t: "Azure Beach Apartments", h: "/azure-beach", tag: "Live", k: "residences apartments buy" },
  { t: "Golf Residences", h: "/live", tag: "Live", k: "villas apartments buy golf" },
  { t: "Island Apartments", h: "/live", tag: "Live", k: "residences marina buy" },
  { t: "Dine at Ayla", h: "/dine", tag: "Dine", k: "restaurants food eat cafe bars" },
  { t: "Ayla Golf Club", h: "/golf-club", tag: "Golf", k: "championship course greg norman tee time" },
  { t: "Golf Membership", h: "/golf-club#membership", tag: "Golf", k: "join club annual" },
  { t: "Golf Academy", h: "/golf-club#academy", tag: "Golf", k: "lessons coaching juniors" },
  { t: "Beach Clubs", h: "/beach-clubs", tag: "Play", k: "beach club pool sea" },
  { t: "Marina Village", h: "/marina-village", tag: "Marina", k: "shops dining cafes boardwalk tenants" },
  { t: "Ayla Marina Berthing", h: "/marina", tag: "Marina", k: "berth yacht boat vessel mooring" },
  { t: "Weddings", h: "/weddings", tag: "Weddings & Events", k: "wedding venue marry" },
  { t: "Events & Functions", h: "/events", tag: "Weddings & Events", k: "corporate private function" },
  { t: "Weddings & Events", h: "/weddings-events", tag: "Weddings & Events", k: "celebrate venue" },
  { t: "What's On", h: "/whats-on", tag: "What's On", k: "events offers calendar happening" },
  { t: "News & Updates", h: "/news", tag: "What's On", k: "latest announcements" },
  { t: "Plan Your Visit", h: "/plan-your-visit", tag: "Plan", k: "map getting here directions visit" },
  { t: "Sustainability", h: "/sustainability", tag: "About", k: "environment awards sdg green" },
  { t: "FAQs", h: "/faqs", tag: "About", k: "questions help" },
  { t: "Contact", h: "/contact", tag: "About", k: "phone email address enquire" },
]
const POPULAR = ["Hyatt Regency Aqaba Ayla", "Ayla Golf Club", "Marina Village", "What's On", "Weddings", "Plan Your Visit"]
const blur = [[2, 100], [4, 85], [8, 70], [16, 55], [32, 40]]

export default function SiteHeader({ children }: { children?: ReactNode }) {
  const [open, setOpen] = useState<string | null>(null)
  const t = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [sOpen, setSOpen] = useState(false)
  const [q, setQ] = useState("")
  const inp = useRef<HTMLInputElement | null>(null)
  useEffect(() => { if (sOpen) { setTimeout(() => inp.current?.focus(), 60) } else setQ("") }, [sOpen])
  const ql = q.trim().toLowerCase()
  const results = ql ? INDEX.filter(r => (r.t + " " + r.tag + " " + r.k).toLowerCase().includes(ql)).slice(0, 7) : []
  const show = (n: string | null) => { if (t.current) clearTimeout(t.current); if (n) setOpen(n); else t.current = setTimeout(() => setOpen(null), 140) }
  return (
    <div id="hdr" className={(open || sOpen ? "mm-open" : "") + (sOpen ? " sr-on" : "")} onMouseLeave={() => show(null)} onKeyDown={e => { if (e.key === "Escape") { setOpen(null); setSOpen(false) } }} style={{ position: "sticky", top: 0, height: 0, width: 1440, zIndex: 50, fontFamily: "'F37 Ginger','Urbanist',system-ui,sans-serif", ["--tint" as string]: "linear-gradient(to bottom,rgba(0,95,155,.3),rgba(0,95,155,0))" }}>
      {children}
      <div className="gblur" aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 0, height: 150, pointerEvents: "none" }}>
        <div style={{ position: "absolute", inset: 0, background: "var(--tint)" }} />
        {blur.map(([b, m]) => (
          <div key={b} style={{ position: "absolute", inset: 0, backdropFilter: `blur(${b}px)`, WebkitBackdropFilter: `blur(${b}px)`, WebkitMaskImage: `linear-gradient(to bottom,#000 0%,transparent ${m}%)`, maskImage: `linear-gradient(to bottom,#000 0%,transparent ${m}%)` }} />
        ))}
      </div>
      <nav aria-label="Main" style={{ position: "absolute", left: 40, right: 40, top: 28, height: 48, zIndex: 5, display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", color: "#fff" }}>
        <a href="/" aria-label="Ayla home" style={{ display: "block", width: 132, height: 48 }}>
          <svg width="132" height="48" viewBox="0 0 169.262 61.396" fill="#ffffff" role="img" aria-label="Ayla logo"><path fill="#ffffff" d="M80.807 19.016c-5.014 7.19-18.54 17.029-23.458 17.029-2.177 0-2.177-1.704-2.177-6.245 0-2.079 0-5.296-.378-6.05a18.65 18.65 0 00-5.718-3.993c-.499-.252-1.404.005-1.345.622.197 2.044.252 6.293.252 16.895 0 3.782.19 4.92 1.609 6.717 2.648 3.594 5.39 4.73 8.796 4.73a21.522 21.522 0 0012.297-4.352 51.15 51.15 0 008.89-7.377c0 3.213 0 7.19-2.175 10.783-3.407 5.391-9.14 5.946-14.248 5.946-5.652 0-9.237-.75-11.202-1.89a.493.493 0 00-.742.498c1.001 4.74 4.66 9.067 16.545 9.067 9.836 0 14.756-3.878 16.836-7.948 2.27-4.254 2.744-7.946 2.744-23.93 0-2.558 0-5.581-6.526-10.502" /><path fill="#ffffff" d="M16.816 19.21c-4.164 0-10.598 5.677-15.325 11.353a13.8 13.8 0 013.024-.38c7.569 0 11.165 1.892 27.346 14.855 1.197.943 3.518 2.906 4.684 3.767.895.662 1.316.654 1.736.445a29.823 29.823 0 005.732-4.487c.118-.123.287-.357.177-.571a192.945 192.945 0 00-13.086-14.67C21.262 19.495 18.991 19.21 16.816 19.21" /><path fill="#ffffff" d="M7.63 35.21C4.9 34.93.568 35.436.027 40.71c-.394 3.86 3.692 7.613 10.185 8.278 6.498.668 7.47-4.182 7.589-5.312.559-5.465-6.309-8.073-10.17-8.468" /><path fill="#ffffff" d="M141.852 19.21c-4.164 0-10.597 5.677-15.329 11.353a13.848 13.848 0 013.027-.38c7.57 0 11.168 1.892 27.347 14.855 1.196.943 3.52 2.906 4.685 3.767.893.662 1.315.654 1.735.445a29.816 29.816 0 005.732-4.487c.118-.123.288-.357.177-.571a192.79 192.79 0 00-13.088-14.67c-9.84-10.027-12.111-10.313-14.286-10.313" /><path fill="#ffffff" d="M132.992 35.21c-2.73-.28-7.062.226-7.603 5.501-.395 3.86 3.691 7.613 10.186 8.278 6.497.668 7.47-4.182 7.588-5.312.558-5.465-6.31-8.073-10.171-8.468" /><path fill="#ffffff" d="M106.836 36.142c-2.094.046-4.8-.824-4.841-1.77-.045-1.068.453-2.156.97-4.437.503-2.218 1.033-4.5 1.172-5.152 1.135-4.92 2.746-11.73 2.746-15.04 0-6.245-9.179-8.23-13.912-9.743a194.915 194.915 0 011.23 22.322c0 2.366-.661 14.19-.661 16.837 0 .609.013 1.19.069 1.75a5.145 5.145 0 001.727 3.64c2.368 1.989 10.695 4.826 14.857 4.826 3.029 0 4.733-1.324 6.625-4.826a113.3 113.3 0 003.974-11.459c-3.669 1.145-10.324 3.184-13.956 3.052" /></svg>
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {nav.map(n => <a key={n} className={"mm-link" + (open === n ? " on" : "")} href={hrefs[n] || "#"} aria-haspopup={mega[n] ? "true" : undefined} aria-expanded={mega[n] ? open === n : undefined} onMouseEnter={() => show(mega[n] ? n : null)} onFocus={() => show(mega[n] ? n : null)} style={{ color: "inherit", textDecoration: "none", fontSize: 15, fontWeight: 500, whiteSpace: "nowrap" }}>{n}</a>)}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 24 }}>
          <span style={{ fontSize: 15, fontWeight: 500, whiteSpace: "nowrap" }}>EN / AR</span>
          <button aria-label={sOpen ? "Close search" : "Search"} aria-expanded={sOpen} onClick={() => { setOpen(null); setSOpen(v => !v) }} style={{ width: 32, height: 32, padding: 0, border: 0, background: "transparent", color: "inherit", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {sOpen ? <X size={26} strokeWidth={1.6} aria-hidden="true" /> : <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7" /><path d="M16 16l5 5" /></svg>}
          </button>
        </div>
      </nav>
      <div className="mm-bar" aria-hidden="true" />
      <div className="sr-scrim" onClick={() => setSOpen(false)} aria-hidden="true" />
      <div className={"sr-panel" + (sOpen ? " on" : "")} role="search" aria-hidden={!sOpen} {...(!sOpen ? { inert: "" as unknown as boolean } : {})}>
        <form className="sr-in" onSubmit={e => { e.preventDefault(); if (results[0]) window.location.href = results[0].h }}>
          <label className="sr-box"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7" /><path d="M16 16l5 5" /></svg>
            <input ref={inp} value={q} onChange={e => setQ(e.target.value)} placeholder="Search Ayla Oasis" aria-label="Search Ayla Oasis" autoComplete="off" />
            {q && <button type="button" className="sr-clear" aria-label="Clear" onClick={() => { setQ(""); inp.current?.focus() }}><X size={20} strokeWidth={1.8} /></button>}
          </label>
          {ql ? (
            <ul className="sr-res">{results.length ? results.map(r => <li key={r.t}><a href={r.h}><span>{r.t}</span><em>{r.tag}</em><ArrowRight size={18} aria-hidden="true" /></a></li>) : <li className="sr-none">No results for “{q.trim()}”. Try a place, activity or service.</li>}</ul>
          ) : (
            <div className="sr-pop"><h3>Popular</h3><div>{POPULAR.map(p => { const r = INDEX.find(i => i.t === p)!; return <a key={p} href={r.h}>{p}</a> })}</div></div>
          )}
        </form>
      </div>
      {nav.filter(n => mega[n]).map(n => (
        <div key={n} className={"mm-panel" + (open === n ? " on" : "")} onMouseEnter={() => show(n)} aria-hidden={open !== n} {...(open !== n ? { inert: "" as unknown as boolean } : {})}>
          <div className="mm-in">
            <div className="mm-groups">
              {mega[n].groups.map(g => (
                <div key={g.h} className="mm-g"><h3>{g.h}</h3><ul>{g.links.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul></div>
              ))}
            </div>
            <div className="mm-cards">
              {mega[n].cards.map(c => (
                <a key={c.t} className="mm-card" href={c.href}><span className="mm-ct">{c.t}</span><span className="mm-ci"><img src={c.img} alt="" loading="lazy" /></span><span className="mm-cl">{c.label}<ArrowRight aria-hidden="true" /></span></a>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
