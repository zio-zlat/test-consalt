import clsx from "clsx";
import { JSX } from "react";

interface ICheckboxInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "id"
> {
  id: string;
  label: JSX.Element | string;
  error: boolean;
  className?: string;
}

export const CheckboxInput = ({
  id,
  label,
  className,
  error,
  ...rest
}: ICheckboxInputProps) => {
  return (
    <div className={className}>
      <input
        type="checkbox"
        id={id}
        className={clsx(
          `shrink-0 appearance-none relative w-7.5 h-7.5 flex justify-center items-center border-2 rounded-sm cursor-pointer 
          lg:w-8 lg:h-8 checked:before:absolute checked:before:content-[''] checked:before:w-4.75 checked:before:h-3.5 
          checked:before:bg-[url(/image/check-mark.svg)] checked:before:bg-no-repeat checked:before:bg-contain checked:before:lg:w-5.25 checked:before:lg:h-3.75`,
          error ? "border-[#FF4E4E]" : "border-[#606566]",
        )}
        {...rest}
      />
      <label
        htmlFor={id}
        className={clsx(
          "text-[12px] leading-[1.2] lg:text-[16px] lg:leading-[1.1]",
          error ? "text-[#FF4E4E]" : "text-[#CDCDCD]",
        )}
      >
        {label}
      </label>
    </div>
  );
};
