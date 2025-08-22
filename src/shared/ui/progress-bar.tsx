import type { FC } from "react";

type ProgressBarProps = {
  progress: number | null;
  className?: string;
};

export const ProgressBar: FC<ProgressBarProps> = ({
  progress = null,
  className,
}) => {
  return (
    <div className={`w-full bg-white overflow-hidden ${!className ? "" : className}`}>
      <div
        className="bg-blue-500 h-4"
        style={{ width: progress !== null ? `${progress}%` : "0%" }}
      />
    </div>
  );
};
