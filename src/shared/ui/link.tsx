import type { ComponentProps, FC, ReactNode } from "react";
import { Link as RouterLink } from "react-router";
import { InformationCircleIcon } from "@heroicons/react/24/solid";

type LinkProps = ComponentProps<typeof RouterLink> & {
  notification?: boolean;
  icon?: ReactNode;
};

export const Link: FC<LinkProps> = ({
  to,
  children,
  notification,
  icon,
  className = "",
}) => {
  return (
    <RouterLink
      to={to}
      className={`flex items-center gap-2 justify-between bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors ${className}`}
    >
      <div className="flex items-center gap-2">
        {icon && <span className="size-4">{icon}</span>}
        <span className="hidden sm:block">{children}</span>
      </div>

      {notification && (
        <InformationCircleIcon className="hidden size-2 sm:block" />
      )}
    </RouterLink>
  );
};
