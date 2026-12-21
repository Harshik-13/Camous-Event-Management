import { sampleEvents, sampleRegistrations } from '../data/events';

export const EVENTS_STORAGE_KEY = 'campus_events_data';
export const REGISTRATIONS_STORAGE_KEY = 'campus_registrations_data';

/**
 * Retrieve events list from localStorage, seeding with sampleEvents on first load.
 */
export function getEvents() {
  try {
    const savedEvents = localStorage.getItem(EVENTS_STORAGE_KEY);
    if (savedEvents === null) {
      localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(sampleEvents));
      return [...sampleEvents];
    }
    const parsed = JSON.parse(savedEvents);
    return Array.isArray(parsed) ? parsed : [...sampleEvents];
  } catch {
    return [...sampleEvents];
  }
}

/**
 * Retrieve a single event by ID from persisted localStorage events.
 */
export function getEventById(eventId) {
  if (!eventId) return null;
  const events = getEvents();
  return events.find((event) => event.id === eventId) || null;
}

/**
 * Save a newly created event from the Organizer Dashboard.
 */
export function saveEvent(newEvent) {
  const title = newEvent?.title?.trim() || '';
  const description = newEvent?.description?.trim() || '';
  const category = newEvent?.category?.trim() || '';
  const date = newEvent?.date?.trim() || '';
  const time = newEvent?.time?.trim() || '';
  const venue = newEvent?.venue?.trim() || '';
  const organizer = newEvent?.organizer?.trim() || '';
  const capacity = Number(newEvent?.capacity);

  if (!title || !description || !category || !date || !time || !venue || !organizer) {
    return {
      success: false,
      message: 'Please fill in all required event fields.',
    };
  }

  if (Number.isNaN(Date.parse(date))) {
    return {
      success: false,
      message: 'Please provide a valid event date.',
    };
  }

  if (!Number.isInteger(capacity) || capacity <= 0) {
    return {
      success: false,
      message: 'Capacity must be a positive whole number.',
    };
  }

  const events = getEvents();
  const createdEvent = {
    id: `evt-${Date.now()}`,
    title,
    description,
    category,
    date,
    time,
    venue,
    organizer,
    capacity,
  };

  const updatedEvents = [createdEvent, ...events];

  try {
    localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(updatedEvents));
  } catch {
    return {
      success: false,
      message: 'Could not save event to local storage.',
    };
  }

  return {
    success: true,
    event: createdEvent,
    events: updatedEvents,
    message: `Event "${createdEvent.title}" has been published.`,
  };
}

/**
 * Retrieve student registrations.
 * TODO (Team Member 2): Load registrations from localStorage using REGISTRATIONS_STORAGE_KEY.
 */

export function getRegistrations() {
  const savedRegistrations = localStorage.getItem(REGISTRATIONS_STORAGE_KEY);

  if (savedRegistrations === null) {
    localStorage.setItem(
      REGISTRATIONS_STORAGE_KEY,
      JSON.stringify(sampleRegistrations)
    );
    return sampleRegistrations;
  }

  try {
    return JSON.parse(savedRegistrations);
  } catch {
    return sampleRegistrations;
  }
}


/**
 * Check if a student has already registered for a given event.
 * TODO (Team Member 2): Compare email and/or rollNumber against saved registrations for eventId.
 */

export function isDuplicateRegistration(eventId, email, rollNumber) {
  const registrations = getRegistrations();

  return registrations.some((reg) => {
    return (
      reg.eventId === eventId &&
      (
        reg.email.toLowerCase() === email.trim().toLowerCase() ||
        reg.rollNumber.toLowerCase() === rollNumber.trim().toLowerCase()
      )
    );
  });
}


/**
 * Save a new student event registration.
 * TODO (Team Member 2): Validate duplicate registration, generate an ID/timestamp,
 * and append the registration to localStorage under REGISTRATIONS_STORAGE_KEY.
 */

export function saveRegistration(registrationData) {
  const event = getEventById(registrationData.eventId);

  if (!event) {
    return {
      success: false,
      message: 'Event not found.',
    };
  }

  if (
    isDuplicateRegistration(
      registrationData.eventId,
      registrationData.email,
      registrationData.rollNumber
    )
  ) {
    return {
      success: false,
      message: 'You have already registered for this event.',
    };
  }

  const registrations = getRegistrations();

  if (registrations.filter(
    (reg) => reg.eventId === registrationData.eventId
  ).length >= event.capacity) {
    return {
      success: false,
      message: 'Sorry, this event is full.',
    };
  }

  const newRegistration = {
    ...registrationData,
    id: `reg-${Date.now()}`,
    eventTitle: event.title,
    eventDate: event.date,
    eventVenue: event.venue,
    status: 'Registered',
    registeredAt: new Date().toISOString(),
  };

  const updatedRegistrations = [
    ...registrations,
    newRegistration,
  ];

  localStorage.setItem(
    REGISTRATIONS_STORAGE_KEY,
    JSON.stringify(updatedRegistrations)
  );

  return {
    success: true,
    message: 'Registration successful!',
    registration: newRegistration,
  };
}


/**
 * Count total registrations for a specific event.
 * TODO (Team Member 2 / Team Member 3): Compute dynamic count from persisted registrations.
 */

export function getEventRegistrationCount(eventId) {
  const registrations = getRegistrations();

  return registrations.filter(
    (reg) => reg.eventId === eventId
  ).length;
}

