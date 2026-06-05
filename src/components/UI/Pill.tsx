import type { HTMLAttributes, ReactNode } from 'react'

interface PillProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  className?: string
}

const Pill = ({ children, className, ...props }: PillProps) => {
  return (
    <div
      className={`
        inline-flex items-center gap-2 px-3 py-1.5 rounded-full
        bg-gray-50 border border-gray-300 text-gray-900
        dark:bg-[#1A1A18] dark:border-[#3A3A38] dark:text-white
        ${className}`}
      {...props}
    >
      {/* Glowing yellow dot */}
      <span className="relative flex items-center justify-center shrink-0 animate-pulse">
        {/* Solid dot */}
        <span className="relative w-2 h-2 rounded-full bg-[#FFD003]" />
      </span>

      {/* Content */}
      <span className="leading-none">
        {children}
      </span>
    </div>
  )
}

export default Pill