import { useState } from 'react';
import { EVENT_CATEGORIES } from '../data/events';
import {
  getEventRegistrationCount,
  getEvents,
  getRegistrations,
} from '../services/storage';

function OrganizerDashboard() {
  const events = getEvents();
  const registrations = getRegistrations();

  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    category: EVENT_CATEGORIES[0],
    date: '',
    time: '',
    venue: '',
    organizer: '',
    capacity: '',
  });

  const [formNotice, setFormNotice] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewEvent((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateEvent = (e) => {
    e.preventDefault();

    // TODO (Team Member 3): Validate all new event fields (non-empty, valid date, positive capacity).
    // TODO (Team Member 3): Persist new event to LocalStorage via saveEvent() and refresh events list.
    console.log('Placeholder organizer event submission:', newEvent);

    setFormNotice(
      'Placeholder submit: Event creation persistence and validation are not implemented yet.'
    );
  };

  return (
    <div className="page-container">
      <h1>Organizer Dashboard</h1>
      <p>Overview of campus events and basic event creation layout.</p>

      {/* Summary Statistics */}
      {/* TODO (Team Member 3): Compute registration counts dynamically from LocalStorage */}
      <div className="stats-grid">
        <div className="stat-box">
          <h3>Total Sample Events</h3>
          <p className="stat-number">{events.length}</p>
        </div>
        <div className="stat-box">
          <h3>Total Sample Registrations</h3>
          <p className="stat-number">{registrations.length}</p>
        </div>
      </div>

      {/* Event Registration Counts Table */}
      <section className="section-block">
        <h2>Event Registration Summary (Sample Data)</h2>
        <table className="basic-table">
          <thead>
            <tr>
              <th>Event Title</th>
              <th>Category</th>
              <th>Date</th>
              <th>Sample Registrations</th>
              <th>Capacity</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id}>
                <td>{event.title}</td>
                <td>{event.category}</td>
                <td>{event.date}</td>
                <td>{getEventRegistrationCount(event.id)}</td>
                <td>{event.capacity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Basic Event Creation Form Layout */}
      <section className="section-block">
        <h2>Create New Event (Starter Layout)</h2>
        <form className="basic-form" onSubmit={handleCreateEvent}>
          <div className="form-group">
            <label htmlFor="title">Event Title</label>
            <input
              id="title"
              type="text"
              name="title"
              value={newEvent.title}
              onChange={handleChange}
              placeholder="Enter event title"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              rows="3"
              value={newEvent.description}
              onChange={handleChange}
              placeholder="Enter event description"
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={newEvent.category}
              onChange={handleChange}
            >
              {EVENT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              type="date"
              name="date"
              value={newEvent.date}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="time">Time</label>
            <input
              id="time"
              type="text"
              name="time"
              value={newEvent.time}
              onChange={handleChange}
              placeholder="e.g., 10:00 AM - 01:00 PM"
            />
          </div>

          <div className="form-group">
            <label htmlFor="venue">Venue</label>
            <input
              id="venue"
              type="text"
              name="venue"
              value={newEvent.venue}
              onChange={handleChange}
              placeholder="Enter event venue"
            />
          </div>

          <div className="form-group">
            <label htmlFor="organizer">Organizer</label>
            <input
              id="organizer"
              type="text"
              name="organizer"
              value={newEvent.organizer}
              onChange={handleChange}
              placeholder="Club or department name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="capacity">Capacity</label>
            <input
              id="capacity"
              type="number"
              name="capacity"
              value={newEvent.capacity}
              onChange={handleChange}
              placeholder="e.g., 100"
            />
          </div>

          <button type="submit" className="btn-primary">
            Create Event
          </button>

          {formNotice && <p className="placeholder-notice">{formNotice}</p>}
        </form>
      </section>
    </div>
  );
}

export default OrganizerDashboard;
