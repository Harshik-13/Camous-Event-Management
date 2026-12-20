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
  return sampleRegistrations;
}

/**
 * Check if a student has already registered for a given event.
 * TODO (Team Member 2): Compare email and/or rollNumber against saved registrations for eventId.
 */
export function isDuplicateRegistration(eventId, email, rollNumber) {
  console.log('TODO: Check duplicate registration for:', { eventId, email, rollNumber });
  return false;
}

/**
 * Save a new student event registration.
 * TODO (Team Member 2): Validate duplicate registration, generate an ID/timestamp,
 * and append the registration to localStorage under REGISTRATIONS_STORAGE_KEY.
 */
export function saveRegistration(registrationData) {
  console.warn('Placeholder saveRegistration called. Persistence not implemented yet.', registrationData);
  return {
    success: false,
    message: 'TODO: Implement registration persistence in storage.js',
  };
}

/**
 * Count total registrations for a specific event.
 * TODO (Team Member 2 / Team Member 3): Compute dynamic count from persisted registrations.
 */
export function getEventRegistrationCount(eventId) {
  const registrations = getRegistrations();
  // Currently only reflects hardcoded sampleRegistrations
  return registrations.filter((reg) => reg.eventId === eventId).length;
}
