import { Outlet } from 'react-router'
import { Toaster } from 'sonner'

export const RootLayout = () => {
  return (
    <main className="min-h-dvh">
      <Outlet />

      <Toaster
        position="bottom-center"
        offset={20}
        mobileOffset={20}
        toastOptions={{
          unstyled: true,
          className: 'flex justify-center',
        }}
      />
    </main>
  )
}
