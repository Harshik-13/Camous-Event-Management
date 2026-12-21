import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getRegistrations } from '../services/storage';

function MyRegistrations() {
  // TODO (Team Member 2): Read real persisted registrations from LocalStorage instead of sample data
  const registrations = [...getRegistrations()].reverse();
  const [selectedRegistration, setSelectedRegistration] = useState(null);

  return (
    <div className="page-container">
      <h1>My Registrations</h1>
      <p>View your registered campus events and registration status.</p>

      {/* TODO (Team Member 2): Add empty state UI when the student has zero registrations */}
      {registrations.length === 0 ? (
        <p>You have not registered for any events yet.</p>
      ) : (
        <div className="registrations-list">
          {registrations.map((reg) => (
            <div key={reg.id} className="registration-item">
              <div>
                <h3>{reg.eventTitle}</h3>
                <p>
                  <strong>Date:</strong> {reg.eventDate} | <strong>Venue:</strong> {reg.eventVenue}
                </p>
                <p>
                  <strong>Status:</strong> {reg.status}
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
                  {selectedRegistration?.id === reg.id ? 'Hide Details' : 'View Details'}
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
        <div className="details-box" style={{ marginTop: '20px' }}>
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
