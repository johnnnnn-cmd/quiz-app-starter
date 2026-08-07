import { useEffect, useRef, useState } from "react";

export interface TimerProps {
  duration: number;
  onExpire: () => void;
  isActive?: boolean;
  resetKey?: string | number;
  label?: string;
}

export function Timer({
  duration,
  onExpire,
  isActive = true,
  resetKey,
  label = "Time left",
}: TimerProps) {
  const [remainingTime, setRemainingTime] = useState(duration);
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    setRemainingTime(duration);
  }, [duration, resetKey]);

  useEffect(() => {
    if (!isActive || remainingTime <= 0) {
      return;
    }

    const timerId = window.setTimeout(() => {
      setRemainingTime((current) => {
        const next = current - 1;
        if (next <= 0) {
          onExpireRef.current();
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => window.clearTimeout(timerId);
  }, [isActive, remainingTime]);

  const progressPercentage = duration > 0 ? (remainingTime / duration) * 100 : 0;

  return (
    <div className="timer" role="timer" aria-live="polite">
      <div className="timer__label">{label}</div>
      <div className="timer__value">{remainingTime}s</div>
      <div className="timer__track" aria-hidden="true">
        <div
          className="timer__fill"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
    </div>
  );
}
