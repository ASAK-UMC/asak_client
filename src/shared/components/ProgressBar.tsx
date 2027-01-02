const PROGRESS_COLORS = {
  primary: {
    track: 'bg-green-200',
    fill: 'bg-green-900',
  },
  system: {
    track: 'bg-neutral-100',
    fill: 'bg-neutral-500',
  },
} as const

const PROGRESS_SIZES = {
  sm: 'h-[4px]',
  md: 'h-[7px]',
} as const

type ProgressColor = keyof typeof PROGRESS_COLORS
type ProgressSize = keyof typeof PROGRESS_SIZES
type ProgressLabel = 'none' | 'percentage' | 'step'
type LabelPosition = 'top' | 'bottom'

interface ProgressBarProps {
  value: number
  max?: number
  color?: ProgressColor
  size?: ProgressSize
  label?: ProgressLabel
  labelPosition?: LabelPosition
  animated?: boolean
  className?: string
  labelClassName?: string
  ariaLabel?: string
}

export const ProgressBar = ({
  value,
  max = 100,
  color = 'primary',
  size = 'md',
  label = 'none',
  labelPosition = 'top',
  animated = true,
  className = '',
  labelClassName = '',
  ariaLabel = '진행률',
}: ProgressBarProps) => {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100

  const safeValue = Number.isFinite(value) ? Math.min(Math.max(value, 0), safeMax) : 0

  const percentage = (safeValue / safeMax) * 100

  const labelText = label === 'step' ? `${safeValue}/${safeMax}` : `${Math.round(percentage)}%`

  return (
    <div
      className={[
        'flex w-full min-w-0 gap-4px',
        labelPosition === 'top' ? 'flex-col' : 'flex-col-reverse',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {label !== 'none' && (
        <span
          className={['self-start text-caption-sm text-neutral-600', labelClassName]
            .filter(Boolean)
            .join(' ')}
        >
          {labelText}
        </span>
      )}

      <div
        role="progressbar"
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={safeValue}
        aria-valuetext={
          label === 'step' ? `${safeValue}/${safeMax} 단계` : `${Math.round(percentage)}%`
        }
        className={[
          'w-full overflow-hidden rounded-full',
          PROGRESS_SIZES[size],
          PROGRESS_COLORS[color].track,
        ].join(' ')}
      >
        <div
          className={[
            'h-full rounded-full',
            PROGRESS_COLORS[color].fill,
            animated
              ? 'transition-[width] duration-400 ease-out motion-reduce:transition-none'
              : '',
          ]
            .filter(Boolean)
            .join(' ')}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
