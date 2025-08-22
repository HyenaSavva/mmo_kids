import type { FC } from "react";

export const Spinner: FC = () => (
  <div className="w-full h-full flex justify-center items-center">
    <div className="animate-spin h-8 w-8 rounded-full border-4 border-gray-300 border-t-gray-500" />
  </div>
);
