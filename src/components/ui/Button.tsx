import { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = ({ className = "", ...props }: ButtonProps) => {
  return (
    <button
      className={`rounded bg-brand-primary px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 ${className}`}
      {...props}
    />
  );
};
