import { sampleEvents, sampleRegistrations } from '../data/events';

export const EVENTS_STORAGE_KEY = 'campus_events_data';
export const REGISTRATIONS_STORAGE_KEY = 'campus_registrations_data';

function readStorage(key, seedData) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) {
      localStorage.setItem(key, JSON.stringify(seedData));
      return [...seedData];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...seedData];
  } catch {
    return [...seedData];
  }
}

function generateId(prefix) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function writeStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

/**
 * Retrieve events list from localStorage, seeding with sampleEvents on first load.
 */
export function getEvents() {
  return readStorage(EVENTS_STORAGE_KEY, sampleEvents);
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
    id: generateId('evt'),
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
  const saved = writeStorage(EVENTS_STORAGE_KEY, updatedEvents);

  if (!saved) {
    return {
      success: false,
      message: 'Could not save event to local storage. Please check browser storage settings.',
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
 * Retrieve student registrations from localStorage.
 */
export function getRegistrations() {
  return readStorage(REGISTRATIONS_STORAGE_KEY, sampleRegistrations);
}

/**
 * Check if a student has already registered for a given event by email or roll number.
 */
export function isDuplicateRegistration(eventId, email, rollNumber) {
  const normalizedEmail = (email || '').trim().toLowerCase();
  const normalizedRoll = (rollNumber || '').trim().toUpperCase();

  return getRegistrations().some((reg) => {
    if (reg.eventId !== eventId) return false;
    const regEmail = (reg.email || '').trim().toLowerCase();
    const regRoll = (reg.rollNumber || '').trim().toUpperCase();
    return (
      (normalizedEmail && regEmail === normalizedEmail) ||
      (normalizedRoll && regRoll === normalizedRoll)
    );
  });
}

/**
 * Save a new student event registration after checking capacity and duplicates.
 */
export function saveRegistration(registrationData) {
  const event = getEventById(registrationData?.eventId);
  if (!event) {
    return {
      success: false,
      message: 'The selected event could not be found.',
    };
  }

  const currentCount = getEventRegistrationCount(event.id);
  if (currentCount >= event.capacity) {
    return {
      success: false,
      message: 'This event has reached full capacity. Registration is closed.',
    };
  }

  const studentName = registrationData?.studentName?.trim() || '';
  const email = registrationData?.email?.trim() || '';
  const rollNumber = registrationData?.rollNumber?.trim().toUpperCase() || '';
  const department = registrationData?.department?.trim() || '';
  const yearOfStudy = registrationData?.yearOfStudy?.trim() || '';

  if (!studentName || !email || !rollNumber || !department || !yearOfStudy) {
    return {
      success: false,
      message: 'Please fill in all required registration fields.',
    };
  }

  if (isDuplicateRegistration(event.id, email, rollNumber)) {
    return {
      success: false,
      message:
        'A registration with this email or roll number already exists for this event.',
    };
  }

  const registrations = getRegistrations();
  const newRegistration = {
    id: generateId('reg'),
    eventId: event.id,
    eventTitle: event.title,
    eventDate: event.date,
    eventVenue: event.venue,
    studentName,
    email,
    rollNumber,
    department,
    yearOfStudy,
    status: 'Confirmed',
    registeredAt: new Date().toISOString().split('T')[0],
  };

  const updatedRegistrations = [newRegistration, ...registrations];
  const saved = writeStorage(REGISTRATIONS_STORAGE_KEY, updatedRegistrations);

  if (!saved) {
    return {
      success: false,
      message: 'Could not save registration to local storage.',
    };
  }

  return {
    success: true,
    registration: newRegistration,
    registrations: updatedRegistrations,
    message: 'Registration confirmed successfully.',
  };
}

/**
 * Count total registrations for a specific event dynamically from localStorage.
 */
export function getEventRegistrationCount(eventId) {
  const registrations = getRegistrations();
  return registrations.filter((reg) => reg.eventId === eventId).length;
}
