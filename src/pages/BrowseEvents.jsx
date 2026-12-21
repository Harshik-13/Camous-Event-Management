import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import EventList from '../components/EventList';
import { EVENT_CATEGORIES } from '../data/events';
import { getEvents, getRegistrations } from '../services/storage';

function BrowseEvents() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const selectedCategory =
    categoryParam && EVENT_CATEGORIES.includes(categoryParam)
      ? categoryParam
      : 'All';

  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date-asc');
  const [openOnly, setOpenOnly] = useState(false);

  const events = useMemo(() => getEvents(), []);
  const registrationCounts = useMemo(() => {
    const counts = new Map();
    for (const reg of getRegistrations()) {
      counts.set(reg.eventId, (counts.get(reg.eventId) || 0) + 1);
    }
    return counts;
  }, []);

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSortBy('date-asc');
    setOpenOnly(false);
    setSearchParams({});
  };

  const displayedEvents = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const filtered = events.filter((event) => {
      const matchesCategory =
        selectedCategory === 'All' || event.category === selectedCategory;

      if (!matchesCategory) return false;

      if (openOnly) {
        const remainingSeats =
          event.capacity - (registrationCounts.get(event.id) || 0);
        if (remainingSeats <= 0) return false;
      }

      if (!query) return true;

      return (
        event.title.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query) ||
        event.venue.toLowerCase().includes(query) ||
        event.organizer.toLowerCase().includes(query)
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'date-desc') {
        return b.date.localeCompare(a.date);
      }
      if (sortBy === 'seats-desc') {
        const aRemaining = a.capacity - (registrationCounts.get(a.id) || 0);
        const bRemaining = b.capacity - (registrationCounts.get(b.id) || 0);
        return bRemaining - aRemaining;
      }
      return a.date.localeCompare(b.date);
    });
  }, [events, registrationCounts, searchTerm, selectedCategory, sortBy, openOnly]);

  return (
    <div className="page-container">
      <h1>Browse Events</h1>
      <p>Explore upcoming campus events across all departments and clubs.</p>

      <div className="filter-bar">
        <div className="search-box">
          <Search size={16} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by title, description, venue, or organizer..."
            aria-label="Search events"
          />
          {searchTerm && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setSearchTerm('')}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <select
          value={selectedCategory}
          onChange={handleCategoryChange}
          aria-label="Filter by category"
        >
          <option value="All">All Categories</option>
          {EVENT_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort events"
        >
          <option value="date-asc">Soonest Date</option>
          <option value="date-desc">Latest Date</option>
          <option value="seats-desc">Most Seats Available</option>
        </select>

        <label className="open-only-toggle">
          <input
            type="checkbox"
            checked={openOnly}
            onChange={(e) => setOpenOnly(e.target.checked)}
          />
          Hide full events
        </label>
      </div>

      <p className="results-count">
        Showing {displayedEvents.length} of {events.length} events
      </p>

      <EventList
        events={displayedEvents}
        registrationCounts={registrationCounts}
        emptyMessage="No campus events match your current search or category filter."
        onReset={handleResetFilters}
      />
    </div>
  );
}

export default BrowseEvents;
