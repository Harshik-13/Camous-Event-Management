import EventCard from './EventCard';

function EventList({ events }) {
  // TODO (Team Member 1): Implement proper empty state UI and error handling when no events match search/filter
  if (!events || events.length === 0) {
    return <p>No events to display.</p>;
  }

  return (
    <div className="event-list">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}

export default EventList;
