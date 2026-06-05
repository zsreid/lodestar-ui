import type { ButtonHTMLAttributes, ReactNode } from 'react'


// Variant map — all styles defined in one place

const buttonVariants = {
    primary:
    'bg-[#FFD003] text-[#000000] font-semibold hover:brightness-95 dark:bg-[#FFD003] dark:text-[#000000] dark:hover:brightness-95',
    secondary:
    'bg-white text-[#0A0A08] border border-[#D0D0C8] hover:bg-[#F7F7F5] dark:bg-[#0A0A08] dark:text-white dark:border-[#3A3A38] dark:hover:bg-[#1A1A18]',
    tertiary:
    'bg-[#0A0A08] text-white border border-[#0A0A08] hover:bg-[#2A2A28] dark:bg-white dark:text-[#0A0A08] dark:border-white dark:hover:bg-[#F0F0EE]',
    danger: 
    'bg-[#C0392B] text-white border border-[#C0392B] hover:bg-[#9B2D22] ...',
} as const

type ButtonVariant = keyof typeof buttonVariants

interface BaseButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  func?: () => void
  className?: string
  variant?: ButtonVariant
}
const BaseButton = ({ children, variant = 'primary', func, className, ...props }: BaseButtonProps) =>  {
    return (
        <button
            className={`px-6 gap-1 text-sm transition duration-300 ease-in-out rounded-md cursor-pointer flex items-center flex-nowrap justify-center ${className} ${buttonVariants[variant]}`}
            onClick={func}
            {...props}
        >
            {children}
        </button>
    )
}

export default BaseButton;