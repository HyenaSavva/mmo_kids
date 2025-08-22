import type { ButtonHTMLAttributes, FC } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {}

export const Button: FC<ButtonProps> = ({ children, ...props }) => {
  const defaultClasses =
    "bg-blue-500 cursor-pointer w-full text-white px-4 py-2 rounded whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors ";

  return (
    <button {...props} className={defaultClasses + props.className}>
      {children}
    </button>
  );
};
