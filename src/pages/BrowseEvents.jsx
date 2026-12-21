import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import EventList from '../components/EventList';
import { EVENT_CATEGORIES } from '../data/events';
import { getEvents } from '../services/storage';

function BrowseEvents() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  const validInitialCategory =
    initialCategory && EVENT_CATEGORIES.includes(initialCategory)
      ? initialCategory
      : 'All';

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(validInitialCategory);

  const events = useMemo(() => getEvents(), []);

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    setSelectedCategory(category);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSearchParams({});
  };

  const displayedEvents = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return events.filter((event) => {
      const matchesCategory =
        selectedCategory === 'All' || event.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        event.title.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query) ||
        event.venue.toLowerCase().includes(query) ||
        event.organizer.toLowerCase().includes(query)
      );
    });
  }, [events, searchTerm, selectedCategory]);

  return (
    <div className="browse-page">
      <header className="page-header">
        <h1>Explore Campus Events</h1>
        <p>Discover workshops, competitions, cultural programmes and more.</p>
      </header>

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
      </div>

      <p className="results-count">
        Showing {displayedEvents.length} of {events.length} events
      </p>

      <EventList
        events={displayedEvents}
        emptyMessage="Try changing your search or category."
        onReset={handleResetFilters}
      />
    </div>
  );
}

export default BrowseEvents;