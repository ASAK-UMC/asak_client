import type { ButtonHTMLAttributes, ReactNode } from 'react'

const BUTTON_BASE =
  'inline-flex items-center justify-center gap-[6px] rounded-8 ' +
  'text-body-md-bold text-center max-w-full ' +
  'cursor-pointer transition-colors ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'focus-visible:outline-primary ' +
  'disabled:cursor-not-allowed disabled:opacity-50'

const BUTTON_VARIANTS = {
  green: {
    solid: 'bg-green-900 text-neutral-0',
    soft: 'bg-green-200 text-green-900',
    outline: 'bg-neutral-0 text-green-900 border-[0.8px] border-secondary',
  },
  neutral: {
    solid: 'bg-neutral-900 text-neutral-0',
    soft: 'bg-neutral-200 text-neutral-700',
    outline: 'bg-neutral-0 text-neutral-900 border-[0.8px] border-neutral-300',
  },
  accent: {
    solid: 'bg-accent-400 text-neutral-0',
  },
} as const

const BUTTON_SIZES = {
  sm: 'min-h-[40px] px-16px py-8px',
  md: 'min-h-[48px] px-24px py-12px',
  lg: 'min-h-[52px] px-[36px] py-[14px]',
} as const

type ButtonSize = keyof typeof BUTTON_SIZES
type ButtonColor = keyof typeof BUTTON_VARIANTS
type ButtonVariant = 'solid' | 'soft' | 'outline'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  color?: ButtonColor
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: ReactNode
  fullWidth?: boolean
  isLoading?: boolean
}

export const Button = ({
  color = 'green',
  variant = 'solid',
  size = 'md',
  icon,
  fullWidth = false,
  isLoading = false,
  disabled = false,
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) => {
  const variantStyle =
    color === 'accent' ? BUTTON_VARIANTS.accent.solid : BUTTON_VARIANTS[color][variant]

  return (
    <button
      {...props}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={[
        BUTTON_BASE,
        variantStyle,
        BUTTON_SIZES[size],
        fullWidth ? 'w-full' : 'w-fit',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {isLoading ? (
        <span
          aria-hidden="true"
          className="size-16px shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none"
        />
      ) : (
        icon && (
          <span aria-hidden="true" className="inline-flex shrink-0 items-center justify-center">
            {icon}
          </span>
        )
      )}

      <span className="min-w-0 wrap-break-word">{children}</span>
    </button>
  )
}
