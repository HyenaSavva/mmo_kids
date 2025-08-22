import { useGetAllQuestsQuery } from "@/entities/quests";
import { QuestPanel } from "@/widgets";

export const QuestsList = () => {
  const { data } = useGetAllQuestsQuery();

  return (
    <div>
      <ul>
        {data?.map((quest) => (
          <QuestPanel key={quest.id} quest={quest} />
        ))}
      </ul>
    </div>
  );
};
