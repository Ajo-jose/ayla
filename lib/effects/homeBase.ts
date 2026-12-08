// page scale-to-width + header tint on scroll (was part of the old hero effect)
export default function homeBase() {
  const page = document.getElementById('page')
  const hdr = document.getElementById('hdr')
  const fit = () => page && page.style.setProperty('--z', String(document.documentElement.clientWidth / 1440 || 1))
  window.addEventListener('resize', fit)
  fit()
  let sc: boolean | null = null
  const onScroll = () => {
    const s = (window.scrollY || 0) > 60
    if (s !== sc && hdr) {
      sc = s
      hdr.style.setProperty('--tint', s ? 'linear-gradient(to bottom, rgba(0, 95, 155, 0.8), rgba(0, 95, 155, 0))' : 'linear-gradient(to bottom, rgba(0, 95, 155, 0.3), rgba(0, 95, 155, 0))')
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
}
