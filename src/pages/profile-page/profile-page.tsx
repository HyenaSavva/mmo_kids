import { useAuth } from "@/entities/auth";
import { UploadProfile } from "@/features";
import { supabase } from "@/shared/api";
import { useImage } from "@/shared/hooks";
import { Button, Skeleton } from "@/shared/ui";

export const ProfilePage = () => {
  const { user, emailConfirmed, isAuthenticated, isLoading } = useAuth();
  const avatarImage = useImage("images", "avatars", "first.png");

  if (isLoading) return <Skeleton />;

  return (
    <section className="flex flex-col gap-4">
      <div className="w-fit flex p-4 gap-4">
        <img
          src={avatarImage}
          alt="Avatar"
          draggable={false}
          className="w-24 h-24 object-cover rounded-full"
        />
        <UploadProfile />
      </div>

      <div className="w-full">
        {isAuthenticated ? (
          <div className="bg-green-100 p-4 rounded w-full">
            <h3 className="font-bold text-green-800">✅ Authenticated</h3>
            <p>Email: {user?.email}</p>
            <p>UID: {user?.id}</p>
            <p>Email confirmed: {emailConfirmed ? "✅" : "❌"}</p>
          </div>
        ) : (
          <div className="bg-red-100 p-4 rounded w-full">
            <h3 className="font-bold text-red-800">❌ Not Authenticated</h3>
            <p>Please sign in to continue</p>
          </div>
        )}
      </div>

      <Button
        className="text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-600 transition-colors"
        onClick={async () => await supabase.auth.signOut()}
        disabled={!isAuthenticated}
      >
        Sign Out
      </Button>
    </section>
  );
};
