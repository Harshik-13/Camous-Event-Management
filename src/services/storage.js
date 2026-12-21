import { sampleEvents, sampleRegistrations } from '../data/events';

export const EVENTS_STORAGE_KEY = 'campus_events_data';
export const REGISTRATIONS_STORAGE_KEY = 'campus_registrations_data';

/**
 * Retrieve events list.
 * TODO (Team Member 3): Load events from localStorage using EVENTS_STORAGE_KEY.
 * Seed localStorage with sampleEvents on first load so newly created organizer events persist.
 */
export function getEvents() {
  return sampleEvents;
}

/**
 * Retrieve a single event by ID.
 * TODO (Team Member 1 / Team Member 3): Ensure this reads from persisted localStorage events.
 */
export function getEventById(eventId) {
  const events = getEvents();
  return events.find((event) => event.id === eventId) || null;
}

/**
 * Save a newly created event from the Organizer Dashboard.
 * TODO (Team Member 3): Persist the new event in localStorage and return the updated events list.
 */
export function saveEvent(newEvent) {
  console.warn('Placeholder saveEvent called. LocalStorage persistence not implemented yet.', newEvent);
  return {
    success: false,
    message: 'TODO: Implement organizer event creation persistence in storage.js',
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

