import type { ReactNode } from 'react'

const TOAST_BASE =
  'flex min-h-12 max-w-full items-center gap-2.5 ' + 'px-16px py-8px font-sans text-body-sm-medium'

const TOAST_COLORS = {
  light: {
    container: 'bg-neutral-0 text-neutral-900 shadow-[0_0_8px] shadow-neutral-500/24',
    action: 'text-green-900',
  },
  dark: {
    container: 'bg-neutral-900 text-neutral-0 shadow-[0_0_8px] shadow-black/24',
    action: 'text-green-300',
  },
} as const

const TOAST_SHAPES = {
  pill: 'rounded-full',
  rounded: 'rounded-8',
} as const

type ToastColor = keyof typeof TOAST_COLORS
type ToastShape = keyof typeof TOAST_SHAPES

interface ToastAction {
  label: string
  onClick: () => void
}

export interface ToastProps {
  message: string
  color?: ToastColor
  shape?: ToastShape
  icon?: ReactNode
  action?: ToastAction
  className?: string
}

export const Toast = ({
  message,
  color = 'light',
  shape = 'pill',
  icon,
  action,
  className = '',
}: ToastProps) => {
  const colorStyle = TOAST_COLORS[color]

  return (
    <div
      className={[
        TOAST_BASE,
        colorStyle.container,
        TOAST_SHAPES[shape],
        action ? 'w-full max-w-87.5' : 'w-fit',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span
        aria-hidden="true"
        className="flex size-20px shrink-0 items-center justify-center [&>svg]:size-full [&>img]:size-full"
      >
        {icon}
      </span>

      <span className="min-w-0 flex-1 wrap-break-word">{message}</span>

      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className={[
            'shrink-0 cursor-pointer whitespace-nowrap',
            'text-body-sm-medium',
            'focus-visible:outline-2 focus-visible:outline-offset-2',
            'focus-visible:outline-current',
            colorStyle.action,
          ].join(' ')}
        >
          {action.label}
        </button>
      )}
    </div>
  )
}
