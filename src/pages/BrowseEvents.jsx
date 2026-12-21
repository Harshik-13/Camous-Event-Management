import { useState } from 'react';
import { Search } from 'lucide-react';
import EventList from '../components/EventList';
import { EVENT_CATEGORIES } from '../data/events';
import { getEvents } from '../services/storage';

function BrowseEvents() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const events = getEvents();

  // TODO (Team Member 1): Implement search filtering across event title, description, venue, and organizer.
  // TODO (Team Member 1): Implement category filtering when selectedCategory !== 'All'.
  // Currently, all events are returned unfiltered as a starter placeholder.
  const displayedEvents = events;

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
            placeholder="Search events... (TODO: filter not connected)"
            aria-label="Search events"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          aria-label="Filter by category"
        >
          <option value="All">All Categories (TODO: filter not connected)</option>
          {EVENT_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <EventList events={displayedEvents} />
    </div>
  );
}

export default BrowseEvents;
