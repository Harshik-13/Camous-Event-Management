import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { EVENT_CATEGORIES } from '../data/events';
import {
  getEvents,
  getRegistrations,
  saveEvent,
} from '../services/storage';

const INITIAL_EVENT_FORM = {
  title: '',
  description: '',
  category: EVENT_CATEGORIES[0],
  date: '',
  time: '',
  venue: '',
  organizer: '',
  capacity: '',
};

function OrganizerDashboard() {
  const [events, setEvents] = useState(() => getEvents());
  const [registrations] = useState(() => getRegistrations());
  const registrationCounts = useMemo(() => {
    const counts = new Map();
    for (const reg of registrations) {
      counts.set(reg.eventId, (counts.get(reg.eventId) || 0) + 1);
    }
    return counts;
  }, [registrations]);
  const [newEvent, setNewEvent] = useState(INITIAL_EVENT_FORM);
  const [errors, setErrors] = useState({});
  const [formNotice, setFormNotice] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewEvent((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (formNotice) {
      setFormNotice(null);
    }
  };

  const validateEventForm = () => {
    const nextErrors = {};

    if (!newEvent.title.trim()) nextErrors.title = 'Event title is required.';
    if (!newEvent.description.trim())
      nextErrors.description = 'Event description is required.';
    if (!newEvent.category.trim()) nextErrors.category = 'Category is required.';

    if (!newEvent.date.trim()) {
      nextErrors.date = 'Event date is required.';
    } else if (Number.isNaN(Date.parse(newEvent.date))) {
      nextErrors.date = 'Please enter a valid date.';
    }

    if (!newEvent.time.trim()) nextErrors.time = 'Event time is required.';
    if (!newEvent.venue.trim()) nextErrors.venue = 'Venue is required.';
    if (!newEvent.organizer.trim())
      nextErrors.organizer = 'Organizer name is required.';

    const capacityNum = Number(newEvent.capacity);
    if (!newEvent.capacity.toString().trim()) {
      nextErrors.capacity = 'Capacity is required.';
    } else if (!Number.isInteger(capacityNum) || capacityNum <= 0) {
      nextErrors.capacity = 'Capacity must be a positive whole number.';
    }

    return nextErrors;
  };

  const handleCreateEvent = (e) => {
    e.preventDefault();
    setFormNotice(null);

    const validationErrors = validateEventForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFormNotice({
        type: 'error',
        text: 'Please fix the highlighted fields before creating the event.',
      });
      return;
    }

    const result = saveEvent(newEvent);
    if (!result.success) {
      setFormNotice({ type: 'error', text: result.message });
      return;
    }

    setEvents(result.events);
    setNewEvent(INITIAL_EVENT_FORM);
    setErrors({});
    setFormNotice({ type: 'success', text: result.message });
  };

  return (
    <div className="page-container">
      <h1>Organizer Dashboard</h1>
      <p>Monitor live event registrations and publish new campus events.</p>

      {/* Summary Statistics */}
      <div className="stats-grid">
        <div className="stat-box">
          <h3>Total Events</h3>
          <p className="stat-number">{events.length}</p>
        </div>
        <div className="stat-box">
          <h3>Total Registrations</h3>
          <p className="stat-number">{registrations.length}</p>
        </div>
      </div>

      {/* Event Registration Counts Table */}
      <section className="section-block">
        <h2>Event Registration Summary</h2>
        <div className="table-wrapper">
          <table className="basic-table">
            <thead>
              <tr>
                <th>Event Title</th>
                <th>Category</th>
                <th>Date</th>
                <th>Registered</th>
                <th>Capacity</th>
                <th>Remaining</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => {
                const count = registrationCounts.get(event.id) || 0;
                const remaining = Math.max(0, event.capacity - count);
                return (
                  <tr key={event.id}>
                    <td>
                      <Link to={`/events/${event.id}`}>{event.title}</Link>
                    </td>
                    <td>{event.category}</td>
                    <td>{event.date}</td>
                    <td>{count}</td>
                    <td>{event.capacity}</td>
                    <td>{remaining === 0 ? 'Full' : remaining}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Create New Event Form */}
      <section className="section-block">
        <h2>Create New Event</h2>
        <form className="basic-form" onSubmit={handleCreateEvent} noValidate>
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
            {errors.title && <span className="field-error">{errors.title}</span>}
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
            {errors.description && (
              <span className="field-error">{errors.description}</span>
            )}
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
            {errors.category && (
              <span className="field-error">{errors.category}</span>
            )}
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
            {errors.date && <span className="field-error">{errors.date}</span>}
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
            {errors.time && <span className="field-error">{errors.time}</span>}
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
            {errors.venue && <span className="field-error">{errors.venue}</span>}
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
            {errors.organizer && (
              <span className="field-error">{errors.organizer}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="capacity">Capacity</label>
            <input
              id="capacity"
              type="number"
              name="capacity"
              min="1"
              step="1"
              value={newEvent.capacity}
              onChange={handleChange}
              placeholder="e.g., 100"
            />
            {errors.capacity && (
              <span className="field-error">{errors.capacity}</span>
            )}
          </div>

          <button type="submit" className="btn-primary">
            Create Event
          </button>

          {formNotice && (
            <p
              className={
                formNotice.type === 'success' ? 'form-success-inline' : 'form-error'
              }
            >
              {formNotice.text}
            </p>
          )}
        </form>
      </section>
    </div>
  );
}

export default OrganizerDashboard;
