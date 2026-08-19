import { useEffect, useRef, useState } from 'react'

/**
 * useScrollReveal — returns a ref and a boolean `isVisible`.
 * Attach `ref` to the element you want to animate in on scroll.
 * `isVisible` flips to true once the element enters the viewport (once only).
 *
 * @param {number} threshold — fraction of element visible before triggering (default 0.15)
 */
export function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect() // fire once
        }
      },
      { threshold }
    )

    const el = ref.current
    if (el) observer.observe(el)

    return () => {
      if (el) observer.unobserve(el)
    }
  }, [threshold])

  return { ref, isVisible }
}
