import { useEffect, useRef, useState } from 'react'

/**
 * Fires once when the element enters the viewport (IntersectionObserver).
 */
export function useInViewOnce<T extends Element>(): [React.RefObject<T>, boolean] {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (visible) return
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '80px', threshold: 0.05 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [visible])

  return [ref, visible]
}