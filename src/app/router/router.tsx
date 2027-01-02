import { createBrowserRouter } from 'react-router'
import { RootLayout } from '@/app/layouts/RootLayout'
import HomePage from '@/pages/home/HomePage'
import ComponentTestPage from '@/pages/ComponentTestPage'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/test', element: <ComponentTestPage /> },
    ],
  },
])
