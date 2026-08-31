import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import TitleBlock from './TitleBlock.jsx'
import Footer from './Footer.jsx'
import Cursor from './Cursor.jsx'
import ScrollProgress from './ScrollProgress.jsx'

const DARK_ROUTES = [/^\/work\/.+/, /^\/contact/]

export default function Layout() {
  const { pathname } = useLocation()
  const [homeDark, setHomeDark] = useState(false)

  const isHome = pathname === '/'
  const dark = isHome ? homeDark : DARK_ROUTES.some((re) => re.test(pathname))

  return (
    <>
      <div className="grain-overlay" />
      <Cursor />
      <ScrollProgress />
      <Navbar dark={dark} />
      <TitleBlock dark={dark} />
      <main>
        <Outlet context={{ setHomeDark }} />
      </main>
      <Footer />
    </>
  )
}
