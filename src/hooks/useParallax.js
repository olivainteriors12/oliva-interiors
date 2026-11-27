import { useEffect } from 'react'

export function useParallax(ref, strength) {
  useEffect(() => {
    const node = ref.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    const update = () => {
      frame = 0
      const y = Math.min(Math.max(window.scrollY, 0), window.innerHeight * 1.5)
      node.style.transform = motion.matches ? '' : `translate3d(0, ${y * strength}px, 0)`
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    motion.addEventListener('change', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      motion.removeEventListener('change', schedule)
    }
  }, [ref, strength])
}
