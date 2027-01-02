import type { ReactNode } from 'react'

export type BottomSheetIconPosition = 'left' | 'right' | 'none'

const ICON_POSITION_STYLES = {
  left: 'flex-row',
  right: 'flex-row-reverse',
  none: 'flex-row',
} as const

export interface BottomSheetMenuItem {
  id: string | number
  label: string
  icon?: ReactNode
  onClick: () => void
  disabled?: boolean
}

interface BottomSheetAction {
  label: string
  onClick: () => void
  disabled?: boolean
}

interface BottomSheetBaseProps {
  title: string
  description?: string
  className?: string
}

interface BottomSheetMenuProps extends BottomSheetBaseProps {
  type: 'menu'
  iconPosition?: BottomSheetIconPosition
  items: BottomSheetMenuItem[]
}

interface BottomSheetActionProps extends BottomSheetBaseProps {
  type: 'action'
  primaryAction: BottomSheetAction
  secondaryAction: BottomSheetAction
}

export type BottomSheetProps = BottomSheetMenuProps | BottomSheetActionProps

export const BottomSheet = (props: BottomSheetProps) => {
  const { title, description, className = '' } = props

  return (
    <section
      aria-label={title}
      className={[
        'flex w-full min-w-0 flex-col gap-8px',
        'rounded-t-16 bg-neutral-0',
        'px-20px pt-12px pb-9',
        'font-sans',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Handle */}
      <div
        aria-hidden="true"
        className="h-1 w-9 shrink-0 self-center rounded-full bg-neutral-300"
      />

      {/* Header */}
      <div className="flex flex-col gap-4px">
        <h2 className="text-h3 text-neutral-900">{title}</h2>

        {description && <p className="text-caption-sm text-neutral-700">{description}</p>}
      </div>

      {/* Menu */}
      {props.type === 'menu' && (
        <div className="flex flex-col gap-8px">
          {props.items.map((item) => {
            const iconPosition = props.iconPosition ?? 'none'

            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                disabled={item.disabled}
                className={[
                  'flex w-full min-w-0 items-center',
                  'gap-3.5 py-12px text-left',
                  'cursor-pointer text-body-sm-medium text-neutral-700',
                  'disabled:cursor-not-allowed disabled:opacity-50',
                  ICON_POSITION_STYLES[iconPosition],
                ].join(' ')}
              >
                {iconPosition !== 'none' && item.icon && (
                  <span className="flex size-20px shrink-0 items-center justify-center">
                    {item.icon}
                  </span>
                )}

                <span className="min-w-0 flex-1">{item.label}</span>
              </button>
            )
          })}
        </div>
      )}

      {/* Action */}
      {props.type === 'action' && (
        <div className="mt-16px flex gap-2.5">
          <button
            type="button"
            onClick={props.secondaryAction.onClick}
            disabled={props.secondaryAction.disabled}
            className={[
              'flex h-13 min-w-0 flex-1 items-center justify-center',
              'rounded-8 bg-green-200 px-4',
              'text-body-md-bold text-green-900',
              'cursor-pointer disabled:cursor-not-allowed disabled:opacity-50',
            ].join(' ')}
          >
            {props.secondaryAction.label}
          </button>

          <button
            type="button"
            onClick={props.primaryAction.onClick}
            disabled={props.primaryAction.disabled}
            className={[
              'flex h-13 min-w-0 flex-1 items-center justify-center',
              'rounded-8 bg-green-900 px-4',
              'text-body-md-bold text-neutral-0',
              'cursor-pointer disabled:cursor-not-allowed disabled:opacity-50',
            ].join(' ')}
          >
            {props.primaryAction.label}
          </button>
        </div>
      )}
    </section>
  )
}
