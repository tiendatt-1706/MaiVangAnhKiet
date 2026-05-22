import { useEffect, useState } from 'react'
import BuyingGuidePage from './pages/BuyingGuidePage'
import Home from './pages/Home'
import StorePage from './pages/StorePage'

function getRoutePath() {
  return window.location.pathname.replace(/\/+$/, '') || '/'
}

function App() {
  const [path, setPath] = useState(getRoutePath)

  useEffect(() => {
    const syncRoute = () => setPath(getRoutePath())

    const handleInternalLinkClick = (event) => {
      const link = event.target.closest('a[href]')

      if (!link || link.target === '_blank' || event.metaKey || event.ctrlKey) {
        return
      }

      const url = new URL(link.href)

      if (url.origin !== window.location.origin) return

      event.preventDefault()
      const nextUrl = `${url.pathname}${url.search}${url.hash}`

      if (nextUrl !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
        window.history.pushState({}, '', nextUrl)
      }

      syncRoute()

      window.setTimeout(() => {
        if (url.hash) {
          document.querySelector(url.hash)?.scrollIntoView({ behavior: 'smooth' })
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
      }, 0)
    }

    window.addEventListener('popstate', syncRoute)
    document.addEventListener('click', handleInternalLinkClick)

    return () => {
      window.removeEventListener('popstate', syncRoute)
      document.removeEventListener('click', handleInternalLinkClick)
    }
  }, [])

  if (path === '/cuahang') return <StorePage />
  if (path === '/quy-trinh-mua-hang' || path === '/quy-trinh-mua') {
    return <BuyingGuidePage />
  }

  return <Home />
}

export default App
