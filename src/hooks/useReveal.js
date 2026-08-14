import { useEffect, useRef, useState } from 'react'

// Returns a ref to attach to any element, and whether it has scrolled into view.
// This replaces the vanilla-JS IntersectionObserver + .reveal/.in classes
// from the HTML mockup with a reusable React hook.
export function useReveal() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect() // only need to trigger once
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, inView]
}
