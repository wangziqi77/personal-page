import { useEffect, useLayoutEffect } from 'react'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import ExploreHobbies from './pages/ExploreHobbies'
import ExploreWorld from './pages/ExploreWorld'
import AISharing from './pages/AISharing'
import { getSectionTop } from './utils/scroll'

const scrollPositions = new Map()

function RouteScrollManager() {
  const location = useLocation()

  useLayoutEffect(() => {
    const html = document.documentElement
    const previousScrollBehavior = html.style.scrollBehavior
    html.style.scrollBehavior = 'auto'

    let targetTop = scrollPositions.get(location.key) ?? 0
    if (location.pathname === '/' && location.state?.scrollTo) {
      targetTop = getSectionTop(location.state.scrollTo) ?? 0
    }

    window.scrollTo({ top: targetTop, behavior: 'auto' })
    html.style.scrollBehavior = previousScrollBehavior

    return () => {
      scrollPositions.set(location.key, window.scrollY)
    }
  }, [location.key, location.pathname, location.state])

  return null
}

function AppShell() {
  const location = useLocation()
  const isSharingPage = location.pathname === '/ai-career'

  return (
    <div className="site-shell min-h-screen bg-cream-100 flex flex-col">
      {!isSharingPage && <Nav />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/explore/hobbies" element={<ExploreHobbies />} />
          <Route path="/explore/world" element={<ExploreWorld />} />
          <Route path="/ai-career" element={<AISharing />} />
        </Routes>
      </main>
    </div>
  )
}

export default function App() {
  useEffect(() => {
    const base = import.meta.env.BASE_URL
    const style = document.createElement('style')
    style.id = 'custom-cursor'
    style.textContent = `* { cursor: url('${base}images/newcursorGIF_small.GIF') 0 0, auto !important; }`
    document.head.appendChild(style)
    return () => document.getElementById('custom-cursor')?.remove()
  }, [])

  return (
    <HashRouter>
      <RouteScrollManager />
      <AppShell />
    </HashRouter>
  )
}
