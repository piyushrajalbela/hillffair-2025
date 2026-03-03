import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Loader from './Loader/index.jsx'
import AboutUs from './AboutUs.jsx'
import EventsTimeline from './Events.jsx'
import Teams from './Teams.jsx'
import Sponsors from './Sponsors.jsx'
import Gallery from './Gallery.jsx'
import Hero from './herosection/Heros.jsx'
import StaggeredMenu from './Navbar.jsx'
import './App.css'
import Footer from './Footer/footer.jsx'

const menuItems = [
  { 
    label: 'Home', 
    ariaLabel: 'Go to home page', 
    link: '/#home',
    description: 'Welcome to Hillffair 2025 - Experience the magic of Astitva'
  },
  { 
    label: 'About Us', 
    ariaLabel: 'Learn about us', 
    link: '/#about',
    description: 'Discover the story behind Hillffair and our mission'
  },
  { 
    label: 'Events', 
    ariaLabel: 'View our events', 
    link: '/#events',
    description: 'Check out our exciting events and schedule'
  },
  { 
    label: 'Gallery', 
    ariaLabel: 'View our gallery', 
    link: '/#gallery',
    description: 'Explore stunning visuals from past events and moments'
  },
  { 
    label: 'Teams', 
    ariaLabel: 'Meet our teams', 
    link: '/#teams',
    description: 'Meet the passionate people who make Hillffair possible'
  },
  { 
    label: 'Sponsors', 
    ariaLabel: 'View our sponsors', 
    link: '/#sponsors',
    description: 'Our valued partners who support this incredible journey'
  }
];

const socialItems = [
  { label: 'Twitter', link: 'https://x.com/Hillffair_NITH' },
  { label: 'GitHub', link: 'https://github.com/pixonoids' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/company/hillffair-nit-hamirpur/?originalSubdomain=in' }
];

function App() {
  const [route, setRoute] = useState(() => window.location.hash.slice(1) || '/')
  const [showLoader, setShowLoader] = useState(true)

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash.slice(1) || '/')
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash) 
  }, [])

  // Initial intro loader: auto-dismiss after short duration
  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 2400)
    return () => clearTimeout(timer)
  }, [])


  return (
    <div className={`app`}>
      <AnimatePresence mode="wait">{showLoader && <Loader />}</AnimatePresence>
      <StaggeredMenu
          position="right"
          items={menuItems}
          socialItems={socialItems}
          displaySocials={true}
          displayItemNumbering={true}
          menuButtonColor="#e9e9ef"
          openMenuButtonColor="#f6a33f"
          changeMenuColorOnOpen={true}
          colors={['var(--sm-bg, #290307)', 'rgba(26, 2, 6, 0.9)']}
          logoUrl="/logo (2).PNG"
          accentColor="#f6a33f"
          onMenuOpen={() => console.log('Menu opened')}
          onMenuClose={() => console.log('Menu closed')}
        />
      {/* Bridge overlay is now mounted inside the Hero component */}
      {(() => {
        const normalizedRoute = route.startsWith('/') ? route : `/${route}`

        if (normalizedRoute === '/' || normalizedRoute === '/home') return <Hero />
        if (normalizedRoute === '/about') return <AboutUs />
        if (normalizedRoute === '/events') return <EventsTimeline />
        if (normalizedRoute === '/gallery') return <Gallery />
        if (normalizedRoute === '/sponsors') return <Sponsors />
        if (normalizedRoute === '/teams') {
          return <Teams />
        }

        // Unknown route fallback
        return (
          <section className="container section">
            <h2>Page not found</h2>
            <p>The page you requested does not exist.</p>
          </section>
        )
      })()}
      {(() => {
        const normalizedRoute = route.startsWith('/') ? route : `/${route}`
        // Sirf Page not found route pe hi global footer render hoga
        // Baaki sab pages apna footer khud handle kar rahe hain
        if (normalizedRoute !== '/' && 
            normalizedRoute !== '/home' &&
            normalizedRoute !== '/gallery' && 
            normalizedRoute !== '/events' && 
            normalizedRoute !== '/teams' && 
            normalizedRoute !== '/about' &&
            normalizedRoute !== '/sponsors') {
          return <Footer />
        }
        return null
      })()}
    </div>
  )
}

export default App