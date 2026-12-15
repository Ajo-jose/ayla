'use client'
import { useEffect } from 'react'

// Serif accent words: pale teal on dark backgrounds, stronger teal on light ones.
// Decided from the heading's own text colour (white = dark background).
export default function SerifTone() {
  useEffect(() => {
    const sel = '.sw-serif, h1 em, h2 em, h3 em, h4 em, [style*="Meno Banner"]'
    const run = () => {
      document.querySelectorAll<HTMLElement>(sel).forEach(e => {
        const h = (e.closest('h1,h2,h3,h4,p') || e.parentElement) as HTMLElement
        const rgb = (getComputedStyle(h).color.match(/\d+/g) || []).map(Number)
        const light = (rgb[0] + rgb[1] + rgb[2]) / 3 > 200
        e.classList.toggle('on-dark', light)
      })
    }
    run()
    const t = [300, 1200, 3000].map(ms => setTimeout(run, ms))
    const mo = new MutationObserver(() => requestAnimationFrame(run))
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { t.forEach(clearTimeout); mo.disconnect() }
  }, [])
  return null
}
