import { Button } from "@/shared/ui";

type QuestButtonProps = {
  status: QuestType["status"];
  progress: QuestType["progress_percentage"];
  onClaim?: () => void;
};

export const QuestButton = ({
  status,
  onClaim,
  progress = 0,
}: QuestButtonProps) => {
  const isCompleted = status === "completed";
  const isActive = status === "active";
  const isNotStarted = status === "not_started";

  return (
    <Button
      onClick={onClaim}
      disabled={!isCompleted}
      className={`
        w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 text-sm
        ${
          isCompleted
            ? "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-md hover:shadow-lg hover:shadow-green-500/25 border border-green-400/20"
            : isActive
            ? "bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border border-blue-200 hover:from-blue-100 hover:to-blue-150 cursor-not-allowed"
            : isNotStarted
            ? "bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white shadow-md hover:shadow-lg border border-indigo-400/20"
            : "bg-gradient-to-r from-gray-100 to-gray-200 text-gray-500 border border-gray-300 cursor-not-allowed"
        }
      `}
    >
      {isCompleted
        ? "🎁 Claim Reward"
        : isActive
        ? `📊 ${progress}% Complete`
        : isNotStarted
        ? "🚀 Start Quest"
        : "🔒 Locked"}
    </Button>
  );
};
