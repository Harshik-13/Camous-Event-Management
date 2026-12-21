import { Link, useParams } from 'react-router-dom';
import { AlertCircle, Calendar, Clock, MapPin, User, Users } from 'lucide-react';
import EventCountdown from '../components/EventCountdown';
import { getEventById, getEventRegistrationCount } from '../services/storage';
import { isEventUpcoming } from '../utils/eventTime';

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
  const isUpcoming = isEventUpcoming(event);

  return (
    <div className="page-container">
      <Link to="/events" className="back-link">
        &larr; Back to Events
      </Link>

      <div className="details-box">
        <div className="event-card-top">
          <span className="event-category">{event.category}</span>
          <span className={`seats-badge ${isFull ? 'seats-full' : ''}`}>
            <Users size={14} />
            {isFull ? 'Event Full' : `${remainingSeats} seats remaining`}
          </span>
        </div>

        <h1>{event.title}</h1>
        <EventCountdown event={event} variant="panel" />
        <p className="details-description">{event.description}</p>

        <div className="details-info">
          <p>
            <Calendar size={16} /> <strong>Date:</strong> {event.date}
          </p>
          <p>
            <Clock size={16} /> <strong>Time:</strong> {event.time}
          </p>
          <p>
            <MapPin size={16} /> <strong>Venue:</strong> {event.venue}
          </p>
          <p>
            <User size={16} /> <strong>Organizer:</strong> {event.organizer}
          </p>
          <p>
            <Users size={16} /> <strong>Capacity:</strong> {event.capacity} seats
          </p>
          <p>
            <strong>Registration Status:</strong> {registeredCount} registered /{' '}
            {remainingSeats} seats remaining
          </p>
        </div>

        <div className="details-actions">
          {!isUpcoming ? (
            <button type="button" className="btn-disabled" disabled>
              Event Ended
            </button>
          ) : isFull ? (
            <button type="button" className="btn-disabled" disabled>
              Registration Closed (Event Full)
            </button>
          ) : (
            <Link to={`/register/${event.id}`} className="btn-primary">
              Register for Event
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventDetails;
