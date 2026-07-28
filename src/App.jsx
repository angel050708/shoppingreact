import { Outlet } from 'react-router-dom'
import { Navbar } from './components/Navbar'

export function App() {
  return (
    <div className="shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <div id="main">
        <Outlet />
      </div>
      <footer className="footer">
        <p className="footer__note">Atelier — a demo storefront built with the FakeStore API.</p>
      </footer>
    </div>
  )
}
