import infoIcon from '@/assets/icons/system/info-colored.svg'

interface InfoPopupProps {
  title: string
  description: string
  className?: string
}

export const InfoPopup = ({ title, description, className = '' }: InfoPopupProps) => {
  const descriptions = description
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)

  return (
    <aside
      aria-label={title}
      className={[
        'flex w-full max-w-80 min-w-0 flex-col',
        'gap-8px rounded-12 bg-neutral-50 p-16px',
        'shadow-[0_0_4px] shadow-neutral-900/16',
        'font-sans',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="flex min-w-0 items-center gap-8px">
        <img src={infoIcon} alt="" className="size-16px shrink-0" />

        <h3 className="min-w-0 text-caption font-bold text-neutral-900">{title}</h3>
      </div>

      {descriptions.length > 0 && (
        <ul className="flex flex-col gap-8px">
          {descriptions.map((line, index) => (
            <li
              key={`${index}-${line}`}
              className="flex min-w-0 items-start gap-4px text-caption-sm text-neutral-900"
            >
              <span aria-hidden="true" className="shrink-0">
                ·
              </span>

              <span className="min-w-0 wrap-break-word">{line}</span>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}
