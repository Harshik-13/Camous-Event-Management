import { Link, useParams } from 'react-router-dom';
import { Calendar, Clock, MapPin, User, Users } from 'lucide-react';
import { getEventById, getEventRegistrationCount } from '../services/storage';

function EventDetails() {
  const { id } = useParams();
  const event = getEventById(id);

  // TODO (Team Member 1 / Team Member 2): Improve error state UI when event ID does not exist
  if (!event) {
    return (
      <div className="page-container">
        <h1>Event Not Found</h1>
        <p>The requested event could not be located.</p>
        <Link to="/events">Back to Browse Events</Link>
      </div>
    );
  }

  // TODO (Team Member 2): Compute dynamic registration count and remaining seats from LocalStorage
  const sampleRegistrationCount = getEventRegistrationCount(event.id);
  const availableSeatsPlaceholder = event.capacity - sampleRegistrationCount;

  return (
    <div className="page-container">
      <Link to="/events" className="back-link">
        &larr; Back to Events
      </Link>

      <div className="details-box">
        <span className="event-category">{event.category}</span>
        <h1>{event.title}</h1>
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
            <strong>Registration Info (Sample):</strong> {sampleRegistrationCount} registered /{' '}
            {availableSeatsPlaceholder} seats remaining (static placeholder)
          </p>
        </div>

        {/* TODO (Team Member 2): Disable registration button if event is full or user is already registered */}
        <div className="details-actions">
          <Link to={`/register/${event.id}`} className="btn-primary">
            Register for Event
          </Link>
        </div>
      </div>
    </div>
  );
}

export default EventDetails;
