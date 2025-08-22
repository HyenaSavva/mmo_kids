import type { FC, ReactNode } from "react";

type ResponsiveWrapperProps = { children?: ReactNode };

export const ResponsiveWrapper: FC<ResponsiveWrapperProps> = ({ children }) => {
  return (
    <div className="flex w-screen h-screen font-pixel select-none">{children}</div>
  );
};
