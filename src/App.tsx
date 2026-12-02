import { lazy, type ComponentType } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'

/** Этапы и разделы грузятся по требованию: главная открывается без Recharts в бандле. */
const page = <K extends string>(load: () => Promise<Record<K, ComponentType>>, name: K) => lazy(() => load().then((m) => ({ default: m[name] })))

const Stage01Role = page(() => import('./pages/Stage01Role'), 'Stage01Role')
const Stage02Cases = page(() => import('./pages/Stage02Cases'), 'Stage02Cases')
const Stage03Tickets = page(() => import('./pages/Stage03Tickets'), 'Stage03Tickets')
const Stage04Plan = page(() => import('./pages/Stage04Plan'), 'Stage04Plan')
const Stage05Memo = page(() => import('./pages/Stage05Memo'), 'Stage05Memo')
const Workflow = page(() => import('./pages/Workflow'), 'Workflow')
const Stack = page(() => import('./pages/Stack'), 'Stack')

export default function App() {
  return (
    <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="01" element={<Stage01Role />} />
            <Route path="02" element={<Stage02Cases />} />
            <Route path="03" element={<Stage03Tickets />} />
            <Route path="04" element={<Stage04Plan />} />
            <Route path="05" element={<Stage05Memo />} />
            <Route path="workflow" element={<Workflow />} />
            <Route path="stack" element={<Stack />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
    </HashRouter>
  )
}
