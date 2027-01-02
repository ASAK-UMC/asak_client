import { TabMenu } from './TabMenu'

export interface TabItem {
  id: string
  label: string
  count?: number
  disabled?: boolean
}

export interface TabBarProps {
  items: TabItem[]
  value: string
  onChange: (value: string) => void
  className?: string
  ariaLabel?: string
}

export const TabBar = ({
  items,
  value,
  onChange,
  className = '',
  ariaLabel = '탭 메뉴',
}: TabBarProps) => {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={[
        'flex w-full min-w-0 items-center',
        'overflow-x-auto border-b-[0.4px]',
        'border-neutral-300 bg-neutral-0',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {items.map((item) => (
        <TabMenu
          key={item.id}
          label={item.label}
          count={item.count}
          selected={value === item.id}
          disabled={item.disabled}
          onClick={() => onChange(item.id)}
          className="min-w-max flex-1"
        />
      ))}
    </div>
  )
}
