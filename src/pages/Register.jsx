
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import RegistrationForm from '../components/RegistrationForm';
import { getEventById, getEvents } from '../services/storage';

function Register() {
  const { id } = useParams();
  const navigate = useNavigate();
  const events = getEvents();

  const [selectedEventId, setSelectedEventId] = useState('');

  const event = id ? getEventById(id) : null;
  const selectedEvent = events.find(
    (item) => item.id === selectedEventId
  );

  if (id && !event) {
    return (
      <div className="page-container">
        <h1>Event Registration</h1>
        <p>Selected event was not found.</p>
        <Link to="/events">Browse Events</Link>
      </div>
    );
  }

  if (!id && !selectedEvent) {
    return (
      <div className="page-container">
        <h1>Event Registration</h1>

        <p>Select an event to register:</p>

        <select
          value={selectedEventId}
          onChange={(e) => setSelectedEventId(e.target.value)}
        >
          <option value="">-- Select Event --</option>

          {events.map((item) => (
            <option key={item.id} value={item.id}>
              {item.title}
            </option>
          ))}
        </select>

        <button
          className="btn-primary"
          disabled={!selectedEventId}
          onClick={() => navigate(`/register/${selectedEventId}`)}
        >
          Continue to Registration
        </button>

        <p>
          <Link to="/events">Browse All Events</Link>
        </p>
      </div>
    );
  }

  const currentEvent = event || selectedEvent;

  return (
    <div className="page-container">
      <Link to={`/events/${currentEvent.id}`} className="back-link">
        &larr; Back to Event Details
      </Link>

      <h1>Event Registration</h1>

      <div className="summary-box">
        <h2>{currentEvent.title}</h2>

        <p>
          <strong>Date:</strong> {currentEvent.date} |
          <strong> Time:</strong> {currentEvent.time}
        </p>

        <p>
          <strong>Venue:</strong> {currentEvent.venue} |
          <strong> Organizer:</strong> {currentEvent.organizer}
        </p>
      </div>

      <RegistrationForm event={currentEvent} />
    </div>
  );
}

export default Register;
