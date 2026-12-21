import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <Calendar size={20} />
          <span>Campus Event Management System</span>
        </Link>

        {/* TODO (Team Member 3): Add active route highlighting and responsive mobile navigation menu */}
        <nav className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/events">Browse Events</Link>
          <Link to="/my-registrations">My Registrations</Link>
          <Link to="/organizer">Organizer Dashboard</Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
