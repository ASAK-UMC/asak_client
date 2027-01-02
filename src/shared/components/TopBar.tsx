import backIcon from '@/assets/icons/system/back.svg'
import bookmarkIcon from '@/assets/icons/system/bookmark.svg'
import bookmarkFillIcon from '@/assets/icons/system/bookmark-fill.svg'
import shareIcon from '@/assets/icons/system/share.svg'
import moreIcon from '@/assets/icons/system/more.svg'

export type TopBarType = 'back' | 'detail' | 'center'

interface TopBarProps {
  title: string
  type?: TopBarType
  isBookmarked?: boolean
  onBack: () => void
  onBookmark?: () => void
  onShare?: () => void
  onMore?: () => void
  className?: string
}

export const TopBar = ({
  title,
  type = 'back',
  isBookmarked = false,
  onBack,
  onBookmark,
  onShare,
  onMore,
  className = '',
}: TopBarProps) => {
  return (
    <header
      className={[
        'relative flex h-16 w-full min-w-0 items-center',
        'gap-8px bg-neutral-0 px-20px',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <button
        type="button"
        onClick={onBack}
        aria-label="뒤로가기"
        className="flex h-11 w-7 shrink-0 cursor-pointer items-center justify-center"
      >
        <img src={backIcon} alt="" className="size-24px" />
      </button>

      <h2
        className={[
          'min-w-0 truncate font-sans text-h3 text-neutral-900',
          type === 'center' ? 'pointer-events-none absolute inset-x-16 text-center' : 'flex-1',
        ].join(' ')}
      >
        {title}
      </h2>

      {type === 'detail' && (
        <div className="flex shrink-0 items-center gap-8px">
          <button
            type="button"
            onClick={onBookmark}
            aria-label={isBookmarked ? '북마크 해제' : '북마크 추가'}
            aria-pressed={isBookmarked}
            disabled={!onBookmark}
            className="flex h-11 w-7 cursor-pointer items-center justify-center disabled:cursor-not-allowed"
          >
            <img
              src={isBookmarked ? bookmarkFillIcon : bookmarkIcon}
              alt=""
              className="size-24px"
            />
          </button>

          <button
            type="button"
            onClick={onShare}
            aria-label="공유"
            disabled={!onShare}
            className="flex h-11 w-7 cursor-pointer items-center justify-center disabled:cursor-not-allowed"
          >
            <img src={shareIcon} alt="" className="size-24px" />
          </button>

          <button
            type="button"
            onClick={onMore}
            aria-label="더보기"
            disabled={!onMore}
            className="flex h-11 w-7 cursor-pointer items-center justify-center disabled:cursor-not-allowed"
          >
            <img src={moreIcon} alt="" className="size-24px" />
          </button>
        </div>
      )}
    </header>
  )
}
