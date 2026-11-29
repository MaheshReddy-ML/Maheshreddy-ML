import { createBrowserRouter, Navigate, useLocation, useParams } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

function LegacyPage({ to, hash }: { to: string; hash?: string }) {
  const location = useLocation()
  const { slug, name } = useParams()
  const suffix = slug ?? name
  const pathname = suffix ? `${to}/${encodeURIComponent(suffix)}` : to
  return <Navigate to={{ pathname, search: location.search, hash: hash ?? location.hash }} replace />
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    HydrateFallback: () => <p className="px-5 py-24" role="status">Opening portfolio…</p>,
    children: [
      { index: true, Component: Home },
      { path: 'about', lazy: async () => ({ Component: (await import('./pages/About')).default }) },
      { path: 'work', lazy: async () => ({ Component: (await import('./pages/Work')).default }) },
      { path: 'research', lazy: async () => ({ Component: (await import('./pages/Research')).default }) },
      { path: 'lab', lazy: async () => ({ Component: (await import('./pages/Lab')).default }) },
      { path: 'lab/:slug', lazy: async () => ({ Component: (await import('./pages/Project')).default }) },
      { path: 'repositories', lazy: async () => ({ Component: (await import('./pages/Repositories')).default }) },
      { path: 'repositories/:name', lazy: async () => ({ Component: (await import('./pages/Repository')).default }) },
      { path: 'contact', lazy: async () => ({ Component: (await import('./pages/Contact')).default }) },
      { path: 'projects', element: <LegacyPage to="/lab" /> },
      { path: 'projects/:slug', element: <LegacyPage to="/lab" /> },
      { path: 'github', element: <LegacyPage to="/repositories" /> },
      { path: 'github/:name', element: <LegacyPage to="/repositories" /> },
      { path: 'skills', element: <LegacyPage to="/about" hash="#skills" /> },
      { path: 'journey', element: <LegacyPage to="/work" hash="#journey" /> },
      { path: '*', Component: NotFound },
    ],
  },
])
