import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Calendar, Menu, X } from 'lucide-react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <Calendar size={20} />
          <span>Campus Event Management System</span>
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/events" onClick={closeMenu}>
            Browse Events
          </NavLink>
          <NavLink to="/my-registrations" onClick={closeMenu}>
            My Registrations
          </NavLink>
          <NavLink to="/organizer" onClick={closeMenu}>
            Organizer Dashboard
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
