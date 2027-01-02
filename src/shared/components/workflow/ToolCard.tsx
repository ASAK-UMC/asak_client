export interface ToolCardProps {
  name: string
  pricing: string
  purpose: string
  logo?: string
  alt?: string
  className?: string
}

export const ToolCard = ({ name, pricing, purpose, logo, alt, className = '' }: ToolCardProps) => {
  return (
    <div
      className={[
        'flex w-full max-w-65 items-center gap-12px',
        'rounded-12 border border-neutral-100',
        'bg-neutral-0 p-3.5 font-sans',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Tool Logo */}
      <div
        className={[
          'flex size-10 shrink-0 items-center justify-center',
          'overflow-hidden rounded-10',
          logo ? '' : 'border border-dashed border-neutral-300 bg-neutral-100',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {logo ? (
          <img src={logo} alt={alt ?? `${name} 로고`} className="size-full object-contain" />
        ) : (
          <span
            role="img"
            aria-label={alt ?? `${name} 로고`}
            className="text-[10px] font-medium text-neutral-500"
          >
            LOGO
          </span>
        )}
      </div>

      {/* Tool Information */}
      <div className="flex min-w-0 flex-1 flex-col gap-4px">
        <div className="flex flex-wrap items-baseline gap-x-4px">
          <span className="wrap-break-word text-body-sm-medium text-neutral-900">{name}</span>

          <span className="wrap-break-word text-label text-neutral-700">{pricing}</span>
        </div>

        <span className="wrap-break-word text-label-bold text-neutral-500">{purpose}</span>
      </div>
    </div>
  )
}
