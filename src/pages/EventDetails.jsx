import { Link, useParams } from 'react-router-dom';
import { AlertCircle, Calendar, CalendarDays, Clock, MapPin, User, Users } from 'lucide-react';
import { getEventById, getEventRegistrationCount } from '../services/storage';

function EventDetails() {
  const { id } = useParams();
  const event = getEventById(id);

  if (!event) {
    return (
      <div className="page-container">
        <div className="error-state">
          <AlertCircle size={32} />
          <h1>Event Not Found</h1>
          <p>
            The requested event (<strong>{id}</strong>) could not be located. It
            may have been removed or the URL may be incorrect.
          </p>
          <Link to="/events" className="btn-primary">
            Back to Browse Events
          </Link>
        </div>
      </div>
    );
  }

  const registeredCount = getEventRegistrationCount(event.id);
  const remainingSeats = Math.max(0, event.capacity - registeredCount);
  const isFull = remainingSeats === 0;

  return (
    <div className="page-container">
      <Link to="/events" className="back-link">
        &larr; Back to Events
      </Link>

      <header className="page-header">
        <span className="event-category">{event.category}</span>
        <h1>{event.title}</h1>
      </header>

      <div className="details-layout">
        <div>
          <div className="details-banner">
            <CalendarDays size={56} aria-hidden="true" />
          </div>
          <h2>About this event</h2>
          <p className="details-description">{event.description}</p>
          <div className="details-info">
            <p>
              <Calendar size={18} aria-hidden="true" /> <strong>Date:</strong> {event.date}
            </p>
            <p>
              <Clock size={18} aria-hidden="true" /> <strong>Time:</strong> {event.time}
            </p>
            <p>
              <MapPin size={18} aria-hidden="true" /> <strong>Venue:</strong> {event.venue}
            </p>
            <p>
              <User size={18} aria-hidden="true" /> <strong>Organizer:</strong> {event.organizer}
            </p>
            <p>
              <Users size={18} aria-hidden="true" /> <strong>Capacity:</strong> {event.capacity} seats
            </p>
          </div>
        </div>

        <aside className="details-panel">
          <h2>{isFull ? 'Registration closed' : 'Registration open'}</h2>
          <p className="details-seats">{remainingSeats}</p>
          <p>seats remaining</p>
          <progress max={event.capacity} value={registeredCount} aria-label="Seats booked" />
          <p>{registeredCount} registered of {event.capacity}</p>
          {isFull ? (
            <button type="button" className="btn-disabled" disabled>
              Event Full
            </button>
          ) : (
            <Link to={`/register/${event.id}`} className="btn-primary">
              Register Now
            </Link>
          )}
        </aside>
      </div>
    </div>
  );
}

export default EventDetails;