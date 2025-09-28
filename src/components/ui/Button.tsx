import React from "react";
import clsx from "clsx";

type BasicButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

interface ButtonProps extends BasicButtonProps {
  content?: string;
  className?: string;
}

const Button = ({ content, className }: ButtonProps) => {
  return (
    <button
      className={clsx("border-1 border-gray-300 p-2 rounded-xl", className)}
    >
      {content}
    </button>
  );
};

export default Button;
