const TOOL_NODE_STYLES = {
  lg: {
    container: 'w-12 gap-4px',
    logo: 'size-12 bg-neutral-100 p-4px',
    placeholder: 'text-[10px]',
  },
  sm: {
    container: 'w-6',
    logo: 'size-6 border border-neutral-200 bg-neutral-50',
    placeholder: 'text-[6px]',
  },
} as const

export type ToolNodeSize = keyof typeof TOOL_NODE_STYLES

export interface ToolNodeProps {
  name: string
  logo?: string
  alt?: string
  size?: ToolNodeSize
  className?: string
}

export const ToolNode = ({ name, logo, alt, size = 'lg', className = '' }: ToolNodeProps) => {
  const styles = TOOL_NODE_STYLES[size]

  return (
    <div
      className={['flex shrink-0 flex-col items-center font-sans', styles.container, className]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        className={[
          'flex shrink-0 items-center justify-center',
          'overflow-hidden rounded-full',
          styles.logo,
        ].join(' ')}
      >
        {logo ? (
          <img src={logo} alt={alt ?? `${name} 로고`} className="size-full object-contain" />
        ) : (
          <span
            role="img"
            aria-label={alt ?? `${name} 로고`}
            className={['font-medium text-neutral-500', styles.placeholder].join(' ')}
          >
            LOGO
          </span>
        )}
      </div>

      {size === 'lg' && (
        <span title={name} className="w-full truncate text-center text-caption text-neutral-700">
          {name}
        </span>
      )}
    </div>
  )
}
