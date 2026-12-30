import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/** One observer is shared by every Reveal on the page. */
let observer: IntersectionObserver | null = null

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.setAttribute('data-shown', '')
        observer?.unobserve(entry.target)
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  )
  return observer
}

type RevealProps = {
  children: ReactNode
  as?: 'div' | 'li' | 'section' | 'article' | 'figure'
  /** `up` slides and fades; `image` wipes the direct child open. */
  variant?: 'up' | 'image'
  /** Stagger, in milliseconds. */
  delay?: number
  className?: string
}

/** Reveals its content the first time it scrolls into view. Styles: motion.css. */
export function Reveal({
  children,
  as: Tag = 'div',
  variant = 'up',
  delay = 0,
  className,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const shared = getObserver()
    shared.observe(element)
    return () => shared.unobserve(element)
  }, [])

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node
      }}
      data-reveal={variant}
      className={className}
      style={
        delay
          ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties)
          : undefined
      }
    >
      {children}
    </Tag>
  )
}
