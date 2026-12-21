import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CalendarDays, Clock, Plus, Users } from 'lucide-react';
import { EVENT_CATEGORIES } from '../data/events';
import {
  getEventRegistrationCount,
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

// Today as YYYY-MM-DD in local time (toISOString would use UTC)
const getTodayKey = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
};

const formatDate = (value) =>
  new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

function OrganizerDashboard() {
  const [events, setEvents] = useState(() => getEvents());
  const [registrations, setRegistrations] = useState(() => getRegistrations());
  const [newEvent, setNewEvent] = useState(INITIAL_EVENT_FORM);
  const [errors, setErrors] = useState({});
  const [formNotice, setFormNotice] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const formRef = useRef(null);
  const todayKey = getTodayKey();

  // Refresh when data changes in another browser tab
  useEffect(() => {
    const reload = () => {
      setEvents(getEvents());
      setRegistrations(getRegistrations());
    };
    window.addEventListener('storage', reload);
    return () => window.removeEventListener('storage', reload);
  }, []);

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
    } else if (newEvent.date < todayKey) {
      nextErrors.date = 'Event date cannot be in the past.';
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
    setStatusFilter('All');
    setSearch('');
    setFormNotice({ type: 'success', text: result.message });
  };

  // Everything below is calculated from the stored data on each render
  const rows = events.map((event) => {
    const count = getEventRegistrationCount(event.id);
    const capacity = Number(event.capacity);
    const isPast = event.date < todayKey;
    const isFull = count >= capacity;
    let status = 'Upcoming';
    if (isPast) status = 'Completed';
    else if (isFull) status = 'Full';
    return {
      ...event,
      count,
      capacity,
      isPast,
      isFull,
      status,
      remaining: Math.max(0, capacity - count),
      percent: capacity > 0 ? Math.min(100, Math.round((count / capacity) * 100)) : 0,
    };
  });

  const stats = [
    { label: 'Total events', value: rows.length, icon: CalendarDays, tone: 'indigo' },
    { label: 'Total registrations', value: registrations.length, icon: Users, tone: 'teal' },
    { label: 'Upcoming events', value: rows.filter((r) => !r.isPast).length, icon: Clock, tone: 'amber' },
    { label: 'Fully booked events', value: rows.filter((r) => r.isFull).length, icon: AlertCircle, tone: 'red' },
  ];

  // Active events first (soonest on top), then completed (latest on top)
  const visibleRows = rows
    .filter((r) => statusFilter === 'All' || r.status === statusFilter)
    .filter((r) => r.title.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => {
      if (a.isPast !== b.isPast) return a.isPast ? 1 : -1;
      return a.isPast ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date);
    });

  const mostRegistered = rows
    .filter((r) => r.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  const nearlyFull = rows
    .filter((r) => !r.isPast && !r.isFull && r.percent >= 80)
    .sort((a, b) => b.percent - a.percent)
    .slice(0, 3);

  const scrollToForm = () => {
    formRef.current.scrollIntoView({ behavior: 'smooth' });
    document.getElementById('title').focus({ preventScroll: true });
  };

  const renderField = (name, label, props = {}, wide = false) => {
    const Tag = props.as || 'input';
    const { as, children, ...rest } = props;
    return (
      <div className={`form-group ${wide ? 'dashboard-wide' : ''}`}>
        <label htmlFor={name}>{label}</label>
        <Tag
          id={name}
          name={name}
          value={newEvent[name]}
          onChange={handleChange}
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          {...rest}
        >
          {children}
        </Tag>
        {errors[name] && (
          <span id={`${name}-error`} className="field-error">{errors[name]}</span>
        )}
      </div>
    );
  };

  const renderHighlights = (title, list, emptyText) => (
    <div className="dashboard-section">
      <h2>{title}</h2>
      {list.length === 0 ? (
        <p className="dashboard-muted">{emptyText}</p>
      ) : (
        <ul className="dashboard-highlights">
          {list.map((r) => (
            <li key={r.id}>
              <Link to={`/events/${r.id}`}>{r.title}</Link>
              <span>{r.count} of {r.capacity} seats</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <div className="organizer-dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Organizer Dashboard</h1>
          <p>Manage your campus events and track registrations.</p>
          <p>{formatDate(todayKey)}</p>
        </div>
        <button type="button" className="btn-secondary" onClick={scrollToForm}>
          <Plus size={18} /> Create New Event
        </button>
      </header>

      <div className="dashboard-stats">
        {stats.map(({ label, value, icon: Icon, tone }) => (
          <div key={label} className={`dashboard-stat-card tone-${tone}`}>
            <span className="dashboard-stat-icon"><Icon size={22} aria-hidden="true" /></span>
            <div className="dashboard-stat-content">
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          </div>
        ))}
      </div>

      <section className="dashboard-section">
        <div className="dashboard-section-header">
          <h2>Manage Events</h2>
          <div className="dashboard-filters">
            <input
              type="search"
              aria-label="Search events by title"
              placeholder="Search by title"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              {['All', 'Upcoming', 'Full', 'Completed'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {visibleRows.length === 0 ? (
          <p className="dashboard-empty-state">
            {rows.length === 0
              ? 'No events yet. Use Create New Event to add your first one.'
              : 'No events match your search or filter.'}
          </p>
        ) : (
          <div className="table-wrapper">
            <table className="dashboard-event-table">
              <thead>
                <tr>
                  {['Event', 'Category', 'Date', 'Venue', 'Registrations', 'Capacity', 'Remaining Seats', 'Status'].map((h) => (
                    <th key={h} scope="col">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((r) => (
                  <tr key={r.id}>
                    <td><Link to={`/events/${r.id}`}>{r.title}</Link></td>
                    <td>{r.category}</td>
                    <td className="dashboard-nowrap">{formatDate(r.date)}</td>
                    <td>{r.venue}</td>
                    <td>
                      {r.count}
                      <progress max="100" value={r.percent} aria-label={`${r.percent}% booked`} />
                    </td>
                    <td>{r.capacity}</td>
                    <td>{r.remaining}</td>
                    <td>
                      <span className={`dashboard-status status-${r.status.toLowerCase()}`}>{r.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="dashboard-insights">
        {renderHighlights('Most registrations', mostRegistered, 'No registrations yet.')}
        {renderHighlights('Almost full', nearlyFull, 'No open event is 80% booked or more.')}
      </div>

      <section className="dashboard-section dashboard-form-card" ref={formRef}>
        <h2>Create a New Event</h2>
        <form onSubmit={handleCreateEvent} noValidate>
          <div className="dashboard-form-grid">
            {renderField('title', 'Event Title', { placeholder: 'Enter event title' }, true)}
            {renderField('description', 'Description', { as: 'textarea', rows: 3, placeholder: 'What will happen at this event?' }, true)}
            {renderField('category', 'Category', {
              as: 'select',
              children: EVENT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>),
            })}
            {renderField('date', 'Date', { type: 'date', min: todayKey })}
            {renderField('time', 'Time', { placeholder: 'e.g., 10:00 AM - 01:00 PM' })}
            {renderField('venue', 'Venue', { placeholder: 'Enter event venue' })}
            {renderField('organizer', 'Organizer', { placeholder: 'Club or department name' })}
            {renderField('capacity', 'Capacity', { type: 'number', min: 1, step: 1, placeholder: 'e.g., 100' })}
          </div>

          {/* e.detail > 1 ignores the second click of a double-click */}
          <button
            type="submit"
            className="btn-primary"
            onClick={(e) => e.detail > 1 && e.preventDefault()}
          >
            Create Event
          </button>

          {formNotice && (
            <p
              role="status"
              className={formNotice.type === 'success' ? 'form-success-inline' : 'form-error'}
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