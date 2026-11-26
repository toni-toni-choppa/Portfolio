import { Routes, Route, Outlet, NavLink } from 'react-router'
import logo from './assets/logo.svg'

import NotFound from './pages/404'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Contact from './pages/Contact'

function Layout() {
  return (
    <>
      <div className={"container"}>
        <header>
          <div className={"logo-container"}>
            <img src={logo} alt="Logo" height="32" width="32" />
            <small>Nexel.Dev</small>
          </div>

          <nav className={"nav-container"}>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </header>
        <div className="content">
          <main>
            <Outlet />
          </main>
          <footer>
            <small>&copy; 2026 Nexel.Dev</small>
          </footer>
        </div>
      </div>
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
