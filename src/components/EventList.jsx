import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CalendarX2 } from 'lucide-react';
import EventCard from './EventCard';
import { getRegistrations } from '../services/storage';

function EventList({
  events,
  registrationCounts: providedCounts,
  emptyMessage = 'No events to display.',
  onReset,
}) {
  const registrationCounts = useMemo(() => {
    if (providedCounts) return providedCounts;
    const counts = new Map();
    for (const reg of getRegistrations()) {
      counts.set(reg.eventId, (counts.get(reg.eventId) || 0) + 1);
    }
    return counts;
  }, [events, providedCounts]);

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
        <EventCard
          key={event.id}
          event={event}
          registeredCount={registrationCounts.get(event.id) || 0}
        />
      ))}
    </div>
  );
}

export default EventList;
