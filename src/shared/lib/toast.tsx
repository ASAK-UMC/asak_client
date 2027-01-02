import { toast } from 'sonner'
import { Toast } from '@/shared/components/Toast'
import type { ToastProps } from '@/shared/components/Toast'

interface ShowToastOptions extends ToastProps {
  duration?: number
}

export const showToast = ({ duration = 3000, action, ...props }: ShowToastOptions) => {
  return toast.custom(
    (id) => (
      <Toast
        {...props}
        action={
          action
            ? {
                label: action.label,
                onClick: () => {
                  toast.dismiss(id)
                  action.onClick()
                },
              }
            : undefined
        }
      />
    ),
    { duration },
  )
}

export const dismissToast = (id?: string | number) => {
  toast.dismiss(id)
}
