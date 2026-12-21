import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { formatCountdown, getCountdownParts } from '../utils/eventTime';

function EventCountdown({ event, variant = 'compact', onExpire }) {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const parts = getCountdownParts(event, nowMs);

  useEffect(() => {
    if (!parts.isUpcoming) return undefined;

    const timerId = setInterval(() => {
      const nextNow = Date.now();
      setNowMs(nextNow);

      const nextParts = getCountdownParts(event, nextNow);
      if (!nextParts.isUpcoming) {
        clearInterval(timerId);
        if (onExpire) onExpire();
      }
    }, 1000);

    return () => clearInterval(timerId);
  }, [event, parts.isUpcoming, onExpire]);

  if (variant === 'panel') {
    if (!parts.isUpcoming) {
      return (
        <div className="countdown-panel countdown-panel-ended">
          <Clock size={18} />
          <span>This event has already ended.</span>
        </div>
      );
    }

    const pad = (n) => String(n).padStart(2, '0');

    return (
      <div className="countdown-panel" aria-live="off">
        <p className="countdown-panel-label">
          <Clock size={16} /> Starts in
        </p>
        <div className="countdown-grid">
          <div className="countdown-unit">
            <span className="countdown-value">{parts.days}</span>
            <span className="countdown-label">Days</span>
          </div>
          <div className="countdown-unit">
            <span className="countdown-value">{pad(parts.hours)}</span>
            <span className="countdown-label">Hours</span>
          </div>
          <div className="countdown-unit">
            <span className="countdown-value">{pad(parts.minutes)}</span>
            <span className="countdown-label">Minutes</span>
          </div>
          <div className="countdown-unit">
            <span className="countdown-value">{pad(parts.seconds)}</span>
            <span className="countdown-label">Seconds</span>
          </div>
        </div>
      </div>
    );
  }

  if (!parts.isUpcoming) {
    return (
      <span className="countdown-badge countdown-ended">
        <Clock size={12} />
        Event Ended
      </span>
    );
  }

  return (
    <span className="countdown-badge" aria-live="off">
      <Clock size={12} />
      Starts in {formatCountdown(parts)}
    </span>
  );
}

export default EventCountdown;
