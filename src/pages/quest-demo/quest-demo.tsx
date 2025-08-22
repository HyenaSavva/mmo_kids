import { QuestPanel } from "@/widgets";

export const QuestPanelDemo = () => {
  const sampleQuests: QuestType[] = [
    {
      id: 1,
      title: "Claim a Descendant Avatar Decoration",
      description:
        "Play The First Descendant for 15 minutes with your Discord client open to unlock a Descendant Avatar",
      difficulty: "easy",
      status: "completed",
      progress_percentage: 100,
      experience: 150,
      reward: "Avatar Decoration",
      image: "/img/quest-descendant.jpg",
      created_at: "2024-08-15",
      family_id: null,
    },
    {
      id: 2,
      title: "Weekly Family Challenge",
      description:
        "Complete 5 quests together with your family members to unlock special rewards",
      difficulty: "medium",
      status: "active",
      progress_percentage: 60,
      experience: 300,
      reward: "Family Badge",
      image: "/img/quest-family.jpg",
      created_at: "2024-08-15",
      family_id: "family-1",
    },
    {
      id: 3,
      title: "Master Explorer",
      description:
        "Discover all hidden locations in the fantasy realm and collect ancient artifacts",
      difficulty: "hard",
      status: "locked",
      progress_percentage: 0,
      experience: 500,
      reward: "Legendary Weapon",
      image: "/img/quest-explorer.jpg",
      created_at: "2024-08-15",
      family_id: null,
    },
  ];

  const handleClaimReward = (questId: number) => {
    console.log(`Claiming reward for quest: ${questId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-2 text-center">
          Quest Panel Demo
        </h1>
        <p className="text-gray-600 text-center mb-8">
          Light theme, compact design - Perfect for family gaming! 🎮
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleQuests.map((quest) => (
            <QuestPanel
              key={quest.id}
              quest={quest}
              onClaim={() => handleClaimReward(quest.id)}
              className="mx-auto"
            />
          ))}
        </div>

        {/* Design notes - light theme */}
        <div className="mt-12 p-6 bg-white rounded-xl border border-gray-200 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            ✨ Light Theme Features:
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ul className="text-gray-700 space-y-2">
              <li>
                🎨 <strong>Light gradients</strong> - white → gray-50 → blue-50
              </li>
              <li>
                📏 <strong>Compact design</strong> - w-80 instead of w-96
              </li>
              <li>
                🎯 <strong>Colorful status badges</strong> -
                green/blue/purple/gray
              </li>
              <li>
                📊 <strong>Subtle progress bars</strong> - thinner and lighter
              </li>
            </ul>
            <ul className="text-gray-700 space-y-2">
              <li>
                🏷️ <strong>Reward pills</strong> - background colored badges
              </li>
              <li>
                ✨ <strong>Clean typography</strong> - better contrast and
                readability
              </li>
              <li>
                🔽 <strong>Smaller image header</strong> - h-24 for more content
                focus
              </li>
              <li>
                📱 <strong>Family-friendly</strong> - bright and welcoming
                design
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
