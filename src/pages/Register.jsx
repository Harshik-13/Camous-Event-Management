import { Link, useParams } from 'react-router-dom';
import RegistrationForm from '../components/RegistrationForm';
import { getEventById, getEvents } from '../services/storage';

function Register() {
  const { id } = useParams();
  const events = getEvents();
  const event = id ? getEventById(id) : events[0];

  // TODO (Team Member 2): Handle invalid event ID error state and support selecting an event if visited via /register directly
  if (!event) {
    return (
      <div className="page-container">
        <h1>Event Registration</h1>
        <p>Selected event was not found.</p>
        <Link to="/events">Browse Events</Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <Link to={`/events/${event.id}`} className="back-link">
        &larr; Back to Event Details
      </Link>

      <h1>Event Registration</h1>
      <div className="summary-box">
        <h2>{event.title}</h2>
        <p>
          <strong>Date:</strong> {event.date} | <strong>Time:</strong> {event.time}
        </p>
        <p>
          <strong>Venue:</strong> {event.venue} | <strong>Organizer:</strong> {event.organizer}
        </p>
      </div>

      <RegistrationForm event={event} />
    </div>
  );
}

export default Register;
