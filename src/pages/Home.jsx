import { Link } from 'react-router-dom';
import {
  Briefcase, Code, Cpu, Lightbulb, Music, Tag, Trophy, Wrench,
} from 'lucide-react';
import EventList from '../components/EventList';
import { EVENT_CATEGORIES } from '../data/events';
import { getEvents } from '../services/storage';

// Icons only. The category names still come from EVENT_CATEGORIES.
const CATEGORY_ICONS = {
  Technical: Cpu,
  Workshop: Wrench,
  Hackathon: Code,
  Cultural: Music,
  Sports: Trophy,
  Entrepreneurship: Briefcase,
};

const HERO_TILES = [
  { label: 'Tech workshops', icon: Code, tone: 'blue' },
  { label: 'Cultural nights', icon: Music, tone: 'lavender' },
  { label: 'Sports meets', icon: Trophy, tone: 'white' },
  { label: 'Startup ideas', icon: Lightbulb, tone: 'indigo' },
];

function Home() {
  const featuredEvents = getEvents().slice(0, 3);

  return (
    <div className="home-page">
      <section className="home-hero">
        <div>
          <h1>Discover What’s Happening on Campus</h1>
          <p>
            Explore exciting events, connect with your campus community and never
            miss an opportunity to learn, create and celebrate.
          </p>
          <div className="hero-actions">
            <Link to="/events" className="btn-primary">Explore Events</Link>
            <Link to="/organizer" className="btn-secondary">Manage Events</Link>
          </div>
        </div>

        <div className="home-collage" aria-hidden="true">
          {HERO_TILES.map(({ label, icon: Icon, tone }) => (
            <div key={label} className={`home-tile tile-${tone}`}>
              <Icon size={30} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="section-header">
          <h2>Featured Campus Events</h2>
          <Link to="/events">View all events</Link>
        </div>
        <EventList events={featuredEvents} />
      </section>

      <section>
        <h2>Explore by Category</h2>
        <div className="home-categories">
          {EVENT_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category] || Tag;
            return (
              <Link
                key={category}
                to={`/events?category=${encodeURIComponent(category)}`}
                className="home-category"
              >
                <Icon size={22} aria-hidden="true" />
                <span>{category}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="home-cta">
        <h2>Your Next Campus Experience Starts Here</h2>
        <p>Find events that match your interests and make the most of your campus life.</p>
        <Link to="/events" className="btn-secondary">Explore Events</Link>
      </section>

      <footer className="home-footer">
        <div>
          <strong>CampusConnect</strong>
          <p>Discover, register for and organise campus events.</p>
        </div>
        <nav aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/events">Browse Events</Link>
          <Link to="/my-registrations">My Registrations</Link>
          <Link to="/organizer">Organizer Dashboard</Link>
        </nav>
        <small>© {new Date().getFullYear()} CampusConnect</small>
      </footer>
    </div>
  );
}

export default Home;