export interface ProgressBarProps {
  current: number;
  total: number;
  label?: string;
}

export function ProgressBar({
  current,
  total,
  label = "Question progress",
}: ProgressBarProps) {
  const safeTotal = Math.max(total, 1);
  const currentStep = Math.min(Math.max(current + 1, 0), safeTotal);
  const progressPercent = (currentStep / safeTotal) * 100;

  return (
    <div className="progress-bar" aria-label={label}>
      <div className="progress-bar__track">
        <div
          className="progress-bar__fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
      <div className="progress-bar__meta">
        <span>{label}</span>
        <span>
          {currentStep} / {safeTotal}
        </span>
      </div>
    </div>
  );
}
