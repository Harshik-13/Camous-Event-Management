import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import RegistrationForm from '../components/RegistrationForm';
import {
  getEventById,
  getEventRegistrationCount,
  getEvents,
} from '../services/storage';

function Register() {
  const { id } = useParams();
  const events = useMemo(() => getEvents(), []);
  const [selectedEventId, setSelectedEventId] = useState(
    () => id || events[0]?.id || ''
  );
  const [countRefresh, setCountRefresh] = useState(0);

  const event = id ? getEventById(id) : getEventById(selectedEventId);

  if (id && !event) {
    return (
      <div className="page-container">
        <div className="error-state">
          <AlertCircle size={32} />
          <h1>Event Not Found</h1>
          <p>
            No event matches the ID <strong>{id}</strong>. It may have been removed
            or the link may be incorrect.
          </p>
          <Link to="/events" className="btn-primary">
            Browse Events
          </Link>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <AlertCircle size={32} />
          <h1>No Events Available</h1>
          <p>There are currently no campus events open for registration.</p>
          <Link to="/organizer" className="btn-primary">
            Go to Organizer Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const registeredCount = countRefresh >= 0 ? getEventRegistrationCount(event.id) : 0;
  const remainingSeats = Math.max(0, event.capacity - registeredCount);

  return (
    <div className="page-container register-page">
      <Link to={`/events/${event.id}`} className="back-link">
        &larr; Back to Event Details
      </Link>

      <h1>Event Registration</h1>

      {!id && events.length > 1 && (
        <div className="form-group event-selector">
          <label htmlFor="eventSelect">Select Event</label>
          <select
            id="eventSelect"
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
          >
            {events.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title} ({item.date})
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="register-layout">
      <div className="summary-box">
        <h2>{event.title}</h2>
        <p>{event.description}</p>
        <p>
          <strong>Date:</strong> {event.date} | <strong>Time:</strong> {event.time}
        </p>
        <p>
          <strong>Venue:</strong> {event.venue} | <strong>Organizer:</strong>{' '}
          {event.organizer}
        </p>
        <p>
          <strong>Availability:</strong> {registeredCount} registered /{' '}
          {remainingSeats} seats remaining (Capacity: {event.capacity})
        </p>
      </div>

      <RegistrationForm
        key={event.id}
        event={event}
        onSuccess={() => setCountRefresh((prev) => prev + 1)}
      />
      </div>
    </div>
  );
}

export default Register;