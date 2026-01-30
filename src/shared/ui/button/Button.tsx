import clsx from "clsx";
import { JSX } from "react";

interface IButtonProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "type" | "children" | "className"
> {
  type?: "submit" | "button" | "reset";
  children?: JSX.Element;
  className?: string;
}

export const Button = ({
  type = "button",
  children,
  className,
  ...rest
}: IButtonProps) => {
  return (
    <button
      type={type}
      className={clsx(
        "flex justify-center items-center bg-[#FDB056] rounded-[20px]",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
};
