import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import EventList from '../components/EventList';
import { EVENT_CATEGORIES } from '../data/events';
import { getEvents } from '../services/storage';
import { getEventStartDate, isEventUpcoming } from '../utils/eventTime';

function Home() {
  const allEvents = useMemo(() => getEvents(), []);

  const categoryCounts = useMemo(() => {
    const counts = new Map();
    for (const event of allEvents) {
      counts.set(event.category, (counts.get(event.category) || 0) + 1);
    }
    return counts;
  }, [allEvents]);

  const upcomingEvents = useMemo(
    () =>
      allEvents
        .filter((event) => isEventUpcoming(event))
        .sort((a, b) => getEventStartDate(a) - getEventStartDate(b))
        .slice(0, 3),
    [allEvents]
  );

  return (
    <div className="page-container">
      <section className="hero-section">
        <h1>Campus Event Management System</h1>
        <p>
          Discover upcoming college technical symposiums, workshops, hackathons,
          cultural nights, and sports events in one centralized place.
        </p>
        <div className="hero-actions">
          <Link to="/events" className="btn-primary">
            Browse All Events
          </Link>
          <Link to="/organizer" className="btn-secondary">
            Organizer Dashboard
          </Link>
        </div>
      </section>

      <section className="section-block">
        <h2>Event Categories</h2>
        <div className="category-list">
          {EVENT_CATEGORIES.map((category) => (
            <Link
              key={category}
              to={`/events?category=${encodeURIComponent(category)}`}
              className="category-item"
            >
              {category} ({categoryCounts.get(category) || 0})
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-header">
          <h2>Upcoming Events</h2>
          <Link to="/events">View all events</Link>
        </div>
        <EventList
          events={upcomingEvents}
          emptyMessage="No upcoming campus events right now. Check back soon or browse past events."
        />
      </section>
    </div>
  );
}

export default Home;
