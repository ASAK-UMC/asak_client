import type { ReactNode } from 'react'

const BUTTON_AREA_LAYOUTS = {
  single: 'grid grid-cols-1',
  ratio: 'grid grid-cols-[minmax(0,1fr)_auto]',
  equal: 'grid grid-cols-2',
  stack: 'grid grid-cols-1',
} as const

type ButtonAreaLayout = keyof typeof BUTTON_AREA_LAYOUTS

interface ButtonAreaProps {
  children: ReactNode
  layout?: ButtonAreaLayout
  className?: string
}

export const ButtonArea = ({ children, layout = 'single', className = '' }: ButtonAreaProps) => {
  return (
    <div
      className={[
        'w-full min-w-0 gap-2.5 px-20px',
        '[&>button]:w-full [&>button]:min-w-0',
        BUTTON_AREA_LAYOUTS[layout],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  )
}
