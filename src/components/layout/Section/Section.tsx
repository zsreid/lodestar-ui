import type { HTMLAttributes, ReactNode } from 'react'

// ─────────────────────────────────────────────
// Size map — max-width + horizontal padding
// ─────────────────────────────────────────────
const sectionSizes = {
  sm:   'max-w-2xl px-4 md:px-6',
  md:   'max-w-4xl px-6 md:px-10',
  lg:   'max-w-6xl px-6 md:px-12',
  xl:   'max-w-7xl px-6 md:px-6',
  full: 'max-w-full px-0',
} as const

// ─────────────────────────────────────────────
// Spacing map — vertical padding
// ─────────────────────────────────────────────
const sectionSpacing = {
  none: '',
  sm:   'py-8  md:py-12',
  md:   'py-12 md:py-16',
  lg:   'py-16 md:py-24',
  xl:   'py-24 md:py-32',
} as const

type SectionSize    = keyof typeof sectionSizes
type SectionSpacing = keyof typeof sectionSpacing

// ─────────────────────────────────────────────
// Props
// ─────────────────────────────────────────────
interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  size?: SectionSize
  spacing?: SectionSpacing
  className?: string
  innerClassName?: string
}

// ─────────────────────────────────────────────
// Section
// ─────────────────────────────────────────────
const Section = ({
  children,
  size = 'lg',
  spacing = 'md',
  className,
  innerClassName,
  ...props
}: SectionProps) => {
  return (
    <section
      className={`w-full relative overflow-hidden border-b border-gray-300 text-left ${sectionSpacing[spacing]} ${className}`}
      {...props}
    >
      <div className={`mx-auto ${sectionSizes[size]} ${innerClassName}`}>
        {children}
      </div>
    </section>
  )
}

export default Section
export { sectionSizes, sectionSpacing }
export type { SectionSize, SectionSpacing }