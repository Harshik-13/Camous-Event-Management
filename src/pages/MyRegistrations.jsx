import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList } from 'lucide-react';
import { getRegistrations } from '../services/storage';

function MyRegistrations() {
  const [registrations] = useState(() => getRegistrations());
  const [selectedRegistration, setSelectedRegistration] = useState(null);

  return (
    <div className="page-container">
      <h1>My Registrations</h1>
      <p>View your registered campus events and registration status.</p>

      {registrations.length === 0 ? (
        <div className="empty-state">
          <ClipboardList size={32} />
          <h3>No Registrations Yet</h3>
          <p>You have not registered for any campus events yet.</p>
          <Link to="/events" className="btn-primary">
            Browse Upcoming Events
          </Link>
        </div>
      ) : (
        <div className="registrations-list">
          {registrations.map((reg) => (
            <div key={reg.id} className="registration-item">
              <div>
                <h3>{reg.eventTitle}</h3>
                <p>
                  <strong>Date:</strong> {reg.eventDate} | <strong>Venue:</strong>{' '}
                  {reg.eventVenue}
                </p>
                <p>
                  <strong>Status:</strong>{' '}
                  <span className="status-badge">{reg.status}</span>
                </p>
              </div>
              <div className="registration-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() =>
                    setSelectedRegistration(
                      selectedRegistration?.id === reg.id ? null : reg
                    )
                  }
                >
                  {selectedRegistration?.id === reg.id
                    ? 'Hide Details'
                    : 'View Details'}
                </button>
                <Link to={`/events/${reg.eventId}`} className="btn-link">
                  Event Page
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedRegistration && (
        <div className="details-box registration-details-panel">
          <h2>Registration Details</h2>
          <p>
            <strong>Registration ID:</strong> {selectedRegistration.id}
          </p>
          <p>
            <strong>Event:</strong> {selectedRegistration.eventTitle}
          </p>
          <p>
            <strong>Student Name:</strong> {selectedRegistration.studentName}
          </p>
          <p>
            <strong>Email:</strong> {selectedRegistration.email}
          </p>
          <p>
            <strong>Roll Number:</strong> {selectedRegistration.rollNumber}
          </p>
          <p>
            <strong>Department:</strong> {selectedRegistration.department}
          </p>
          <p>
            <strong>Year of Study:</strong> {selectedRegistration.yearOfStudy}
          </p>
          <p>
            <strong>Status:</strong> {selectedRegistration.status}
          </p>
          <p>
            <strong>Submitted On:</strong> {selectedRegistration.registeredAt}
          </p>
        </div>
      )}
    </div>
  );
}

export default MyRegistrations;
