
import { Link, useParams } from 'react-router-dom';
import { Calendar, Clock, MapPin, User, Users } from 'lucide-react';
import EventCountdown from '../components/EventCountdown';
import { getEventById, getEventRegistrationCount } from '../services/storage';
import { isEventUpcoming } from '../utils/eventTime';

function EventDetails() {
  const { id } = useParams();
  const event = getEventById(id);

  if (!event) {
    return (
      <div className="page-container">
        <h1>Event Not Found</h1>
        <p>The requested event could not be located.</p>
        <Link to="/events">Back to Browse Events</Link>
      </div>
    );
  }

  const registrationCount = getEventRegistrationCount(event.id);
  const availableSeats = Math.max(0, event.capacity - registrationCount);
  const isFull = availableSeats === 0;
  const isUpcoming = isEventUpcoming(event);

  return (
    <div className="page-container">
      <Link to="/events" className="back-link">
        &larr; Back to Events
      </Link>

      <div className="details-box">
        <span className="event-category">{event.category}</span>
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
            <strong>Registrations:</strong> {registrationCount} registered
          </p>

          <p>
            <strong>Available Seats:</strong> {availableSeats}
          </p>
        </div>

        <div className="details-actions">
          {!isUpcoming ? (
            <button className="btn-disabled" disabled>
              Event Ended
            </button>
          ) : isFull ? (
            <button className="btn-primary" disabled>
              Event Full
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
