import { type FC } from "react";
import { useNavigate } from "react-router";
import {
  HomeIcon,
  ShieldExclamationIcon,
  UserIcon,
  HeartIcon,
} from "@heroicons/react/24/solid";

import { Button, Link } from "@/shared/ui";
import { supabase } from "@/shared/api";

interface AsideProps {
  isOpen: boolean;
}

export const Aside: FC<AsideProps> = ({ isOpen }) => {
  const navigate = useNavigate();
  const defaultClasses =
    "flex flex-col justify-between transition-all duration-300 overflow-hidden whitespace-nowrap bg-gray-100 border-r border-gray-300";

  return (
    <aside
      className={`${defaultClasses} ${isOpen ? "w-20 sm:w-64 p-4" : "w-0"}`}
    >
      <div className="content-center h-full sm:content-normal">
        <h2 className="hidden sm:block text-3xl font-bold mb-4">MMO KIDS</h2>
        <ul className="flex flex-col gap-2">
          <Link to="home" icon={<HomeIcon />} notification={true}>
            Home
          </Link>
          <Link to="main-quests" icon={<ShieldExclamationIcon />}>
            Main Quests
          </Link>
          <Link to="families" icon={<HeartIcon />}>
            Families
          </Link>
          <Link to="profile" icon={<UserIcon />}>
            Profile
          </Link>
        </ul>
      </div>
      <Button
        className="bg-red-500 hover:bg-red-600"
        onClick={async () => {
          await supabase.auth.signOut();
          navigate("/auth");
        }}
      >
        Sign Out
      </Button>
    </aside>
  );
};
