import React, { useState, useEffect } from 'react';

export default function Countdown({ targetDate, ariaLabel }) {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(targetDate));

  function calculateTimeLeft(target) {
    const targetMs = new Date(target).getTime();
    const s = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
    return [
      ['days', Math.floor(s / 86400)],
      ['hrs', Math.floor((s % 86400) / 3600)],
      ['min', Math.floor((s % 3600) / 60)],
      ['sec', s % 60]
    ];
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="cd" id="cd" aria-label={ariaLabel}>
      {timeLeft.map(([unit, value]) => (
        <div key={unit}>
          <b>{String(value).padStart(2, '0')}</b>
          {unit}
        </div>
      ))}
    </div>
  );
}
