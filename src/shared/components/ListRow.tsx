import chevronRightIcon from '@/assets/icons/system/chevron-right.svg'

interface ListRowProps {
  label: string
  onClick: () => void
  disabled?: boolean
  className?: string
}

export const ListRow = ({ label, onClick, disabled = false, className = '' }: ListRowProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={[
        'flex h-14 w-full min-w-0 items-center justify-between',
        'gap-2.5 border-b border-neutral-100 px-20px',
        'cursor-pointer text-left font-sans',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="min-w-0 flex-1 truncate text-body-md-bold text-neutral-900">{label}</span>

      <span
        aria-hidden="true"
        className="size-20px shrink-0 bg-neutral-400"
        style={{
          maskImage: `url("${chevronRightIcon}")`,
          maskSize: 'contain',
          maskPosition: 'center',
          maskRepeat: 'no-repeat',
        }}
      />
    </button>
  )
}
