import { type FC } from "react";
import { useLocation } from "react-router";
import { Bars3Icon } from "@heroicons/react/24/solid";

interface NavigationProps {
  toggleAside: () => void;
}

export const Navigation: FC<NavigationProps> = ({ toggleAside }) => {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-10 overflow-hidden flex items-center gap-4 bg-white border-b-1 border-gray-300 py-2 px-5 select-none">
      <Bars3Icon
        className="h-6 w-6 text-gray-500 font-bold cursor-pointer hover:text-gray-700 transition-colors"
        onClick={toggleAside}
      />
      <h1 className="text-large-line font-bold">{location.pathname}</h1>
    </nav>
  );
};
