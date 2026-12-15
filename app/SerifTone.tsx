'use client'
import { useEffect } from 'react'

// Serif accent words: pale teal on dark backgrounds, stronger teal on light ones.
// Decided from the heading's own text colour (white = dark background).
export default function SerifTone() {
  useEffect(() => {
    const sel = '.sw-serif, h1 em, h2 em, h3 em, h4 em, [style*="Meno Banner"]'
    const SMALL = new Set(['a','an','and','as','at','but','by','for','in','of','on','or','the','to','vs','with','from','into'])
    const titleCase = () => {
      document.querySelectorAll<HTMLElement>('#page h1, #page h2, #page h3').forEach(h => {
        if (h.closest('footer')) return
        const nodes: Text[] = []
        const w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT)
        for (let n = w.nextNode(); n; n = w.nextNode()) if ((n.nodeValue || '').trim()) nodes.push(n as Text)
        if (!nodes.length) return
        const short = nodes.filter(n => (n.nodeValue || '').trim().length === 1).length
        if (nodes.length > 4 && short > nodes.length / 2) return // letter-split animation titles
        let first = true
        nodes.forEach(n => {
          const v = n.nodeValue || ''
          const out = v.replace(/(^|\s)([^\s]+)/g, (m, sp, word) => {
            let r = word
            if (/^[a-z]/.test(word)) {
              const small = SMALL.has(word.toLowerCase())
              if (first || !small) r = word[0].toUpperCase() + word.slice(1)
            }
            if (word.trim()) first = false
            return sp + r
          })
          if (out !== v) n.nodeValue = out
        })
      })
    }
    const run = () => {
      titleCase()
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
