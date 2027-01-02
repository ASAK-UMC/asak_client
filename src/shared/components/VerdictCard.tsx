import chevronRightIcon from '@/assets/icons/system/chevron-right.svg'

const VERDICT_CARD_STYLES = {
  default: 'border-neutral-200 bg-neutral-0',
  selected: 'border-green-900 bg-green-50',
} as const

interface VerdictCardProps {
  title: string
  description: string
  selected?: boolean
  disabled?: boolean
  onClick: () => void
  className?: string
}

export const VerdictCard = ({
  title,
  description,
  selected = false,
  disabled = false,
  onClick,
  className = '',
}: VerdictCardProps) => {
  const styles = VERDICT_CARD_STYLES[selected ? 'selected' : 'default']

  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      onClick={onClick}
      className={[
        'flex w-full min-w-0 items-center gap-12px',
        'rounded-12 border-[1.6px]',
        'py-16px pl-16px pr-12px',
        'cursor-pointer text-left font-sans',
        'disabled:cursor-not-allowed disabled:opacity-50',
        styles,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-4px">
        <span className="text-body-md-bold text-neutral-900">{title}</span>

        <span className="text-caption-sm text-neutral-700">{description}</span>
      </div>

      <img src={chevronRightIcon} alt="" className="size-20px shrink-0" />
    </button>
  )
}
