import { NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const linkClass = ({ isActive }) => (isActive ? 'nav__link nav__link--active' : 'nav__link')

export function Navbar() {
  const { totalUnits } = useCart()

  return (
    <header className="nav">
      <NavLink to="/" className="nav__brand" translate="no">
        Atelier
      </NavLink>
      <nav className="nav__links" aria-label="Main">
        <NavLink to="/" className={linkClass} end>
          Home
        </NavLink>
        <NavLink to="/shop" className={linkClass}>
          Shop
        </NavLink>
        <NavLink to="/cart" className={linkClass}>
          Cart
          {totalUnits > 0 && (
            <span className="nav__badge" aria-hidden="true">
              {totalUnits}
            </span>
          )}
          <span className="visually-hidden">
            {totalUnits > 0 ? `, ${totalUnits} items` : ', empty'}
          </span>
        </NavLink>
      </nav>
    </header>
  )
}
