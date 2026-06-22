import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { HomePage } from '@/pages/HomePage'
import { DailyPage } from '@/pages/DailyPage'
import { ThreeCardPage } from '@/pages/ThreeCardPage'
import { DeckPage } from '@/pages/DeckPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'daily', element: <DailyPage /> },
      { path: 'three', element: <ThreeCardPage /> },
      { path: 'deck', element: <DeckPage /> },
    ],
  },
])
