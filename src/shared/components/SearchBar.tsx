import type { FormEvent } from 'react'
import searchIcon from '@/assets/icons/search.svg'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  onSearch?: (value: string) => void
  placeholder?: string
  disabled?: boolean
  className?: string
  ariaLabel?: string
}

export const SearchBar = ({
  value,
  onChange,
  onSearch,
  placeholder = '어떤 작업을 AI로 하고 싶나요?',
  disabled = false,
  className = '',
  ariaLabel = '검색어 입력',
}: SearchBarProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (disabled || !value.trim()) return

    onSearch?.(value.trim())
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={[
        'flex h-12 w-full min-w-0 items-center',
        'gap-8px rounded-10 bg-neutral-100 px-3.5',
        'focus-within:ring-1 focus-within:ring-neutral-400',
        disabled ? 'cursor-not-allowed opacity-50' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <button
        type="submit"
        disabled={disabled}
        aria-label="검색"
        className="flex shrink-0 cursor-pointer items-center justify-center disabled:cursor-not-allowed"
      >
        <img src={searchIcon} alt="" className="size-20px" aria-hidden="true" />
      </button>

      <input
        type="text"
        inputMode="search"
        enterKeyHint="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        aria-label={ariaLabel}
        className={[
          'h-full w-full min-w-0 bg-transparent',
          'font-sans text-body-md-medium text-neutral-900',
          'placeholder:text-neutral-500',
          'caret-neutral-1000 outline-none',
          'disabled:cursor-not-allowed',
        ].join(' ')}
      />
    </form>
  )
}
