const TAB_MENU_STYLES = {
  selected: {
    container: 'border-green-900',
    label: 'text-body-md-bold text-neutral-900',
  },
  unselected: {
    container: 'border-transparent',
    label: 'text-body-md-medium text-neutral-500',
  },
} as const

export interface TabMenuProps {
  label: string
  count?: number
  selected?: boolean
  disabled?: boolean
  onClick: () => void
  className?: string
}

export const TabMenu = ({
  label,
  count,
  selected = false,
  disabled = false,
  onClick,
  className = '',
}: TabMenuProps) => {
  const styles = TAB_MENU_STYLES[selected ? 'selected' : 'unselected']

  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      onClick={onClick}
      className={[
        'flex h-12.5 min-w-0 items-center justify-center',
        'gap-4px border-b-2 px-20px',
        'cursor-pointer whitespace-nowrap font-sans',
        'disabled:cursor-not-allowed disabled:opacity-50',
        styles.container,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className={styles.label}>{label}</span>

      {count !== undefined && <span className="text-body-sm-medium text-neutral-300">{count}</span>}
    </button>
  )
}
