import { useEffect, useRef } from 'react'

const format = (n: number) => n.toLocaleString('en-US')

/** Counts up once when visible. The final value is what the server renders. */
export function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = ref.current
    if (
      !element ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return

    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1600, 1)
        element.textContent = format(Math.round(value * (1 - (1 - t) ** 4)))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(element)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      element.textContent = format(value)
    }
  }, [value])

  return (
    <span className="count">
      <span ref={ref}>{format(value)}</span>
      {suffix}
    </span>
  )
}
