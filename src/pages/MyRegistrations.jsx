import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList } from 'lucide-react';
import { getEventById, getRegistrations } from '../services/storage';

function MyRegistrations() {
  const [registrations] = useState(() => getRegistrations());
  const [selectedRegistration, setSelectedRegistration] = useState(null);

  return (
    <div className="page-container">
      <h1>My Registrations</h1>
      <p>Keep track of the campus events you have registered for.</p>

      {registrations.length === 0 ? (
        <div className="empty-state">
          <ClipboardList size={32} />
          <h3>You haven't registered for any events yet.</h3>
          <p>Explore upcoming campus events and find something interesting.</p>
          <Link to="/events" className="btn-primary">
            Explore Events
          </Link>
        </div>
      ) : (
        <div className="registrations-list">
          {registrations.map((reg) => {
            // Category and time come from the matching event
            const event = getEventById(reg.eventId);
            const isOpen = selectedRegistration?.id === reg.id;

            return (
              <article key={reg.id} className="registration-item">
                {event && <span className="event-category">{event.category}</span>}
                <h3>{reg.eventTitle}</h3>
                <p><strong>Date:</strong> {reg.eventDate}</p>
                {event && <p><strong>Time:</strong> {event.time}</p>}
                <p><strong>Venue:</strong> {reg.eventVenue}</p>
                <p>
                  <strong>Status:</strong> <span className="status-badge">{reg.status}</span>
                </p>
                <div className="registration-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    aria-expanded={isOpen}
                    onClick={() => setSelectedRegistration(isOpen ? null : reg)}
                  >
                    {isOpen ? 'Hide Details' : 'View Details'}
                  </button>
                  <Link to={`/events/${reg.eventId}`} className="btn-link">
                    Event Page
                  </Link>
                </div>
                {isOpen && (
                  <div className="registration-details-panel">
                    <p><strong>Registration ID:</strong> {reg.id}</p>
                    <p><strong>Student Name:</strong> {reg.studentName}</p>
                    <p><strong>Email:</strong> {reg.email}</p>
                    <p><strong>Roll Number:</strong> {reg.rollNumber}</p>
                    <p><strong>Department:</strong> {reg.department}</p>
                    <p><strong>Year of Study:</strong> {reg.yearOfStudy}</p>
                    <p><strong>Submitted On:</strong> {reg.registeredAt}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MyRegistrations;