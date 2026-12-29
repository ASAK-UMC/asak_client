import { Outlet } from 'react-router'

export const RootLayout = () => {
  return (
    <main className="min-h-dvh">
      <Outlet />
    </main>
  )
}
