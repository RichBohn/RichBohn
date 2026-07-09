import { NavLink } from 'react-router-dom'

const links = [
  { to: '/crm-stack', label: 'CRM Stack' },
  { to: '/about', label: 'About' },
  { to: '/for-developers', label: 'For Developers' },
  { to: '/for-executives', label: 'For Executives' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="navbar__brand" end>
        SellMoreNow
      </NavLink>
      <nav aria-label="Main">
        <ul className="navbar__links">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  isActive ? 'navbar__link navbar__link--active' : 'navbar__link'
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
