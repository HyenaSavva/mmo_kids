import type { FC } from "react";

import { QuestButton } from "@/features";
import { useQuestImage } from "@/shared/hooks";
import { ProgressBar } from "@/shared/ui";

interface QuestPanelProps {
  quest: QuestType;
  onClaim?: () => void;
  className?: string;
}

export const QuestPanel: FC<QuestPanelProps> = ({
  quest: {
    title,
    description,
    difficulty,
    status,
    progress_percentage,
    experience,
    reward,
    image,
  },
  onClaim,
  className = "",
}) => {
  const questImage = useQuestImage(image);
  const isCompleted = status === "completed";
  const isActive = status === "active";
  const isNotStarted = status === "not_started";

  return (
    <div
      className={`
      relative w-80 rounded-xl overflow-hidden 
      bg-gradient-to-br from-white via-gray-50 to-blue-50
      border border-gray-200/60 shadow-lg
      hover:shadow-xl hover:border-blue-300/40
      transition-all duration-300 group
      ${className}
    `}
    >
      {/* Header Image */}
      <div className="relative h-24 overflow-hidden">
        <img
          src={questImage}
          alt={title}
          className="w-full h-full object-contain"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent" />

        {/* Status Badge */}
        <div className="absolute top-2 right-2">
          <span
            className={`
            px-2 py-1 rounded-full text-xs font-semibold
            ${
              isCompleted
                ? "bg-green-100 text-green-700 border border-green-200"
                : isActive
                ? "bg-blue-100 text-blue-700 border border-blue-200"
                : isNotStarted
                ? "bg-purple-100 text-purple-700 border border-purple-200"
                : "bg-gray-100 text-gray-600 border border-gray-200"
            }
          `}
          >
            {isCompleted
              ? "✅ Done"
              : isActive
              ? "🔄 Active"
              : isNotStarted
              ? "🆕 New"
              : "🔒 Locked"}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-3 space-y-2">
        {/* Quest Title */}
        <div>
          <h3 className="text-gray-900 font-bold text-base leading-tight mb-1">
            {title}
          </h3>
          <p className="text-blue-600 text-xs font-medium uppercase tracking-wide">
            {difficulty} QUEST
          </p>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-xs leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* Progress Bar */}
        {isActive && (
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-gray-500">
              <span>Progress</span>
              <span className="font-medium">{progress_percentage}%</span>
            </div>
            <ProgressBar
              progress={progress_percentage}
              className="h-1.5 rounded-full bg-gray-200"
            />
          </div>
        )}

        {/* Rewards */}
        <div className="flex justify-between items-center text-xs">
          <div className="flex space-x-3">
            {experience && (
              <div className="flex items-center space-x-1 text-purple-600 bg-purple-50 px-2 py-1 rounded-full">
                <span>⭐</span>
                <span className="font-medium">{experience} XP</span>
              </div>
            )}
            {reward && (
              <div className="flex items-center space-x-1 text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                <span>🏆</span>
                <span className="font-medium">{reward}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Button Section */}
      <div className="p-3 pt-0">
        <QuestButton
          status={status}
          onClaim={onClaim}
          progress={progress_percentage}
        />
      </div>

      {/* Quest completed badge - light theme */}
      {isCompleted && (
        <div className="absolute bottom-0 left-0 right-0 text-center py-1.5 bg-green-50 border-t border-green-200">
          <span className="text-green-700 text-xs font-medium">
            🎉 Quest completed
          </span>
        </div>
      )}
    </div>
  );
};
