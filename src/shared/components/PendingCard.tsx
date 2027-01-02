interface PendingCardProps {
  title: string
  description?: string
  currentCount: number
  targetCount?: number
  className?: string
}

export const PendingCard = ({
  title,
  description = '아직 기록이 적어요',
  currentCount,
  targetCount = 5,
  className = '',
}: PendingCardProps) => {
  return (
    <article
      className={[
        'flex w-full min-w-0 flex-col gap-8px',
        'rounded-12 border border-neutral-100',
        'bg-neutral-0 p-16px font-sans',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span
        className={[
          'inline-flex w-fit items-center',
          'rounded-6 border border-accent-100',
          'bg-accent-soft-100 px-8px py-4px',
          'text-label text-neutral-900',
        ].join(' ')}
      >
        검증 대기 · {currentCount}/{targetCount}
      </span>

      <h3 className="text-body-sm-bold text-neutral-900 wrap-break-word">{title}</h3>

      {description && (
        <p className="text-caption-sm text-neutral-700 wrap-break-word">{description}</p>
      )}
    </article>
  )
}
