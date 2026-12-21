import { Link } from 'react-router-dom';
import { CalendarX2 } from 'lucide-react';
import EventCard from './EventCard';

function EventList({ events, emptyMessage = 'No events to display.', onReset }) {
  if (!events || events.length === 0) {
    return (
      <div className="empty-state">
        <CalendarX2 size={32} />
        <h3>No Matching Events Found</h3>
        <p>{emptyMessage}</p>
        {onReset ? (
          <button type="button" className="btn-secondary" onClick={onReset}>
            Clear Filters
          </button>
        ) : (
          <Link to="/events" className="btn-secondary">
            Browse All Events
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="event-list">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}

export default EventList;
