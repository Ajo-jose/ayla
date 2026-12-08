"use client"
import { useEffect } from "react"
import { ArrowRight, ArrowUpRight, ChevronDown, Clock, MapPin, Phone, Search } from "lucide-react"
import SiteHeader from "../components/SiteHeader"
import Footer from "../components/Footer"
import dine from "../../lib/effects/dine"
import { venues } from "./data"
import "./dine.css"

const D = (n: number) => ({ ["--d" as string]: n }) as React.CSSProperties
const tabs = [["all", "All"], ["hyatt", "Hyatt Regency"], ["beach", "Beach clubs"], ["golf", "Golf club"], ["marina", "Marina Village"]]
const events = [
  ["Event title goes here", "12 Nov", "Category · Location", "/assets/4832270e23473a056a719250ca0b381a.jpg"],
  ["Event title goes here", "24 Nov", "Category · Location", "/assets/c4a023d5c6e76ebbeba11c362135d2e9.jpg"],
  ["Event title goes here", "3 Dec", "Category", "/assets/whatson-fire.png"],
  ["Event title goes here", "15 Dec", "Category · Location", "/assets/2882b24b799ca7a4515f17d6e845880f.jpg"],
]

const slides = [
  ["Hyatt Regency", "Ayla Oasis", "Open daily", "/assets/dine/b23e4a5e.jpg", "Explore"],
  ["Beach Clubs", "The lagoon", "10:00 – sunset", "/assets/dine/7f4be12f.jpg", "Explore"],
  ["Golf Club", "Ayla Golf Club", "07:00 – 22:00", "/assets/dine/88dba3b8.jpg", "Explore"],
  ["Marina Village", "The marina", "Until late", "/assets/dine/d495ec67.jpg", "Explore"],
]

export default function DinePage() {
  useEffect(() => dine(), [])
  return (
    <div id="page" style={{ position: "relative", width: 1440, background: "#ffffff" }}>
      <SiteHeader />
      <main className="vp" data-pg="dine">
        <section className="wh-hero" id="wh-hero" data-screen-label="Hero slider" aria-roledescription="carousel" aria-label="Featured dining">
          <h1 className="wh-h1">Dine at Ayla</h1>
          {slides.map(([t, where, hrs, src, cta], i) => (
            <div key={t} className={"wh-s" + (i === 0 ? " on" : "")} aria-hidden={i !== 0}>
              <img className="wh-m" src={src} alt="" />
              <div className="wh-c">
                <h2 className="wh-t">{t.split(" ").map((w, k) => <span key={k} className="wh-w"><span style={{ ["--i" as string]: k } as React.CSSProperties}>{w}</span></span>)}</h2>
                <div className="wh-meta">
                  <span><MapPin aria-hidden="true" />{where}</span>
                  <span><Clock aria-hidden="true" />{hrs}</span>
                  <a className="wh-res" href="#dv-grid">{cta}<ArrowRight aria-hidden="true" /></a>
                </div>
              </div>
            </div>
          ))}
          <div className="wh-nav" role="group" aria-label="Choose venue">
            {slides.map(([t, where, hrs], i) => (
              <button key={t} className={i === 0 ? "on" : ""} data-i={i} aria-label={"Show " + t}>
                <span><strong>{t}</strong><em>{where} · {hrs}</em></span>
                <span className="wh-bar" />
              </button>
            ))}
          </div>
        </section>

        <section className="dv" data-screen-label="Venues">
          <div className="dv-bar">
            <div className="dv-tabs" role="toolbar" aria-label="Filter venues">{tabs.map(([k, l], i) => <button key={k} className="vp-chip" aria-pressed={i === 0} data-f={k}>{l}</button>)}</div>
            <div className="dv-tools">
              <label className="dv-sort"><span>Sort by</span><select id="dv-sort" defaultValue="i"><option value="i">Featured</option><option value="az">A–Z</option><option value="o">Open now first</option></select><ChevronDown aria-hidden="true" /></label>
              <label className="dv-search"><Search aria-hidden="true" /><input id="dv-q" type="search" placeholder="Search venues" aria-label="Search venues" /></label>
            </div>
          </div>
          <div className="dv-grid" id="dv-grid">
            {venues.map(v => (
              <a key={v.n} className={`mv-card dv-card${v.cl ? " " + v.cl.replace("mv-card dv-card", "").trim() : ""}`.replace("dv-card dv-off", "dv-card dv-off")} data-g={v.g} data-n={v.n} data-o={v.o} data-i={v.i} style={{ ["--torn" as string]: v.torn } as React.CSSProperties} href="#">
                <div className="mv-ctop">
                  <div className="mv-meta"><span className="mv-cat">{v.cat}</span><span className={`mv-badge ${v.bc}`}>{v.bt}</span></div>
                  <h3>{v.t}</h3><span className="mv-rule" aria-hidden="true" />
                  <dl className="mv-info"><dt><Clock aria-hidden="true" /><span className="sw-sr">Hours</span></dt><dd>{v.hrs}</dd><dt><Phone aria-hidden="true" /><span className="sw-sr">Contact</span></dt><dd>{v.ph}</dd></dl>
                </div>
                <div className="mv-img"><img src={v.img} alt="" loading="lazy" /><span className="mv-menu">{v.menu}<b><ArrowRight aria-hidden="true" /></b></span></div>
              </a>
            ))}
          </div>
          <p className="dv-empty" id="dv-empty" hidden>No venues here yet.</p>
        </section>

        <section className="dn-cross" data-screen-label="Cross-link banner">
          <video src="/assets/v/v-events.mp4" autoPlay muted loop playsInline aria-hidden="true" />
          <div className="dn-crin"><h2 className="vp-h2 vp-rv">Planning a private event or <em className="sw-serif">wedding?</em></h2><div className="dn-ctab vp-rv" style={D(1)}><a className="vp-btn" href="/weddings">Explore Weddings<b><ArrowRight aria-hidden="true" /></b></a><a className="vp-btn dn-ctag" href="/events">Explore Events<b><ArrowRight aria-hidden="true" /></b></a></div></div>
        </section>

        <section className="dn-wo" data-screen-label="What's on">
          <div className="dn-wohead"><h2 className="vp-h2 vp-rv">What’s <em className="sw-serif">on</em></h2><a className="about vp-rv" style={D(1)} href="/whats-on">Explore more</a></div>
          <div className="wo-grid wh-ogrid">
            {events.map(([t, d, m, img], i) => (
              <a key={i} className="wo-fc vp-rv" style={{ ["--d" as string]: i } as React.CSSProperties} href="/whats-on">
                <div className="wo-fc-top"><h3>{t}</h3><p className="wo-fc-date">{d}</p><span className="wo-fc-rule" aria-hidden="true" /><p className="wo-fc-meta">{m}</p></div>
                <div className="wo-fc-img"><img src={img} alt="" loading="lazy" /><span className="wo-fc-link">View event<ArrowRight aria-hidden="true" /></span></div>
              </a>
            ))}
          </div>
        </section>

        <section className="ex dn-wd" data-screen-label="While you dine">
          <div className="ex-head"><h2 className="vp-h2 vp-rv">While you dine at <em className="sw-serif">Ayla</em></h2></div>
          <div className="ex-row vp-rv" style={D(1)}>
            <a className="ex-p" href="#"><img src="/assets/dine/2010121f.jpg" alt="" loading="lazy" /><span className="ex-go" aria-hidden="true"><ArrowUpRight /></span><div className="ex-c"><small>01</small><h3>Invest in Ayla</h3></div></a>
            <a className="ex-p" href="/marina-village"><img src="/assets/dine/2010121f.jpg" alt="" loading="lazy" /><span className="ex-go" aria-hidden="true"><ArrowUpRight /></span><div className="ex-c"><small>02</small><h3>Marina Village</h3><p>Berths, boardwalk shops and waterfront dining in one stretch.</p></div></a>
            <a className="ex-p" href="#"><video src="/assets/v/v-events.mp4" autoPlay muted loop playsInline aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} /><span className="ex-go" aria-hidden="true"><ArrowUpRight /></span><div className="ex-c"><small>03</small><h3>Wedding &amp; Events</h3><p>Beachfront and marina venues for weddings, conferences and celebrations.</p></div></a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
