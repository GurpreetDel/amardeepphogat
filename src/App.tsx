import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Filmography from './components/Filmography'
import Gallery from './components/Gallery'
import Press from './components/Press'
import Footer from './components/Footer'
import Members from './components/Members'

type Route = 'home' | 'members'

function routeFromHash(): Route {
  return window.location.hash.startsWith('#/members') ? 'members' : 'home'
}

function useRoute(): Route {
  const [route, setRoute] = useState<Route>(routeFromHash)
  useEffect(() => {
    const onHash = () => {
      const r = routeFromHash()
      setRoute(r)
      if (r !== 'home') window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return route
}

export default function App() {
  const route = useRoute()

  return (
    <div className="grain relative min-h-screen bg-ink">
      {route === 'home' ? (
        <>
          <Nav />
          <main>
            <Hero />
            <About />
            <Filmography />
            <Gallery />
            <Press />
          </main>
        </>
      ) : (
        <main>
          <Members />
        </main>
      )}
      <Footer />
    </div>
  )
}
