import { Link } from 'react-router-dom';
import { Calendar, CalendarDays, Clock, MapPin, User, Users } from 'lucide-react';
import { getEventRegistrationCount } from '../services/storage';

function EventCard({ event }) {
  const shortDescription =
    event.description.length > 100
      ? `${event.description.slice(0, 100).trimEnd()}...`
      : event.description;

  const registeredCount = getEventRegistrationCount(event.id);
  const remainingSeats = Math.max(0, event.capacity - registeredCount);
  const isFull = remainingSeats === 0;

  return (
    <div className="event-card">
      <div className="event-image-placeholder">
        <CalendarDays size={40} aria-hidden="true" />
      </div>

      <div className="event-card-body">
        <div className="event-card-top">
          <span className="event-category">{event.category}</span>
          <span className={`seats-badge ${isFull ? 'seats-full' : ''}`}>
            <Users size={12} />
            {isFull ? 'Event Full' : `${remainingSeats} seats left`}
          </span>
        </div>

        <h3>{event.title}</h3>
        <p className="event-description">{shortDescription}</p>

        <div className="event-meta">
          <p>
            <Calendar size={14} /> <strong>Date:</strong> {event.date}
          </p>
          <p>
            <Clock size={14} /> <strong>Time:</strong> {event.time}
          </p>
          <p>
            <MapPin size={14} /> <strong>Venue:</strong> {event.venue}
          </p>
          <p>
            <User size={14} /> <strong>Organizer:</strong> {event.organizer}
          </p>
        </div>

        <div className="event-card-actions">
          <Link to={`/events/${event.id}`} className="btn-link">
            View Details
          </Link>
          {isFull ? (
            <span className="btn-disabled">Full</span>
          ) : (
            <Link to={`/register/${event.id}`} className="btn-primary">
              Register
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventCard;