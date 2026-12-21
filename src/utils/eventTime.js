const CLOCK_TIME_REGEX = /(\d{1,2}):(\d{2})\s*(AM|PM)/i;

/**
 * Parse an event's date (YYYY-MM-DD) and optional start time string
 * into a local Date object. Falls back to 09:00 local time if no
 * clock time is found in event.time.
 */
export function getEventStartDate(event) {
  if (!event?.date || typeof event.date !== 'string') return null;

  const dateParts = event.date.split('-').map(Number);
  if (dateParts.length !== 3 || dateParts.some(Number.isNaN)) return null;

  const [year, month, day] = dateParts;
  let hours = 9;
  let minutes = 0;

  if (typeof event.time === 'string') {
    const match = event.time.match(CLOCK_TIME_REGEX);
    if (match) {
      let parsedHour = Number(match[1]);
      const parsedMinute = Number(match[2]);
      const period = match[3].toUpperCase();

      if (period === 'PM' && parsedHour < 12) parsedHour += 12;
      if (period === 'AM' && parsedHour === 12) parsedHour = 0;

      if (parsedHour >= 0 && parsedHour <= 23 && parsedMinute >= 0 && parsedMinute <= 59) {
        hours = parsedHour;
        minutes = parsedMinute;
      }
    }
  }

  const parsedDate = new Date(year, month - 1, day, hours, minutes, 0, 0);
  if (Number.isNaN(parsedDate.getTime())) return null;

  return parsedDate;
}

/**
 * Returns true strictly if the event start time is in the future.
 */
export function isEventUpcoming(event, nowMs = Date.now()) {
  const startDate = getEventStartDate(event);
  if (!startDate) return false;
  return startDate.getTime() > nowMs;
}

/**
 * Returns countdown breakdown for an event relative to nowMs.
 * Never returns negative numbers for past events.
 */
export function getCountdownParts(event, nowMs = Date.now()) {
  const startDate = getEventStartDate(event);
  if (!startDate) {
    return { isUpcoming: false, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const diffMs = startDate.getTime() - nowMs;
  if (diffMs <= 0) {
    return { isUpcoming: false, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { isUpcoming: true, days, hours, minutes, seconds };
}

/**
 * Format countdown parts into a compact display string.
 */
export function formatCountdown(parts) {
  if (!parts?.isUpcoming) return 'Event Ended';

  const pad = (n) => String(n).padStart(2, '0');
  const timePart = `${pad(parts.hours)}h ${pad(parts.minutes)}m ${pad(parts.seconds)}s`;
  return parts.days > 0 ? `${parts.days}d ${timePart}` : timePart;
}
