import { useGetAllFamiliesQuery } from "@/entities/families";
import { useToast, Card } from "@/shared/ui";

export const FamiliesPage = () => {
  const { data: families, isLoading, isError } = useGetAllFamiliesQuery();

  const { showError } = useToast();

  if (isError) showError("Failed to load families");

  return (
    <div>
      <h1>Families Page</h1>
      {isLoading && <p>Loading...</p>}
      <div className="flex w-fit gap-2">
        {families && (
          <ul className="w-full flex gap-4 flex-wrap">
            {families.map((family) => {
              return (
                <li key={family.id}>
                  <Card
                    className="w-20"
                    title={family.name}
                    subtitle={family.id}
                    image={family.cover_image}
                    description={family.created_at}
                    tags={["Action", "Co-op", "Shooter", "Strategy"]}
                    achievements={47}
                  />
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};
