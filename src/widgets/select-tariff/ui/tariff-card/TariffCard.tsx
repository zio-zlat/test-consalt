import { DiscountContext } from "@/context/DiscountContext";
import { ITariff } from "@/shared/types";
import clsx from "clsx";

import { useContext, useMemo } from "react";
import { useDiscount } from "./useDiscount";

interface ITariffCardProps {
  tariff: ITariff;
}

export const TariffCard = ({ tariff }: ITariffCardProps) => {
  const { isDiscount } = useContext(DiscountContext);
  const discount = useMemo(
    () =>
      100 - Math.round((tariff.price / tariff.full_price) * 10) * 10 || null,
    [tariff.price, tariff.full_price],
  );

  const {
    prevIsDiscount,
    refDiscount,
    refFullPrice,
    refParentPrice,
    refPrice,
  } = useDiscount(isDiscount);

  return (
    <>
      {(prevIsDiscount || tariff.is_best) && (
        <div
          className={clsx(
            "absolute -top-0.5 left-0 w-full flex justify-end  lg:pl-12.5",
            tariff.is_best ? "pr-3.5 gap-2 sm:gap-4" : "pr-6.5 sm:pr-7 lg:pr-5",
            prevIsDiscount && "lg:justify-between",
          )}
        >
          {prevIsDiscount && (
            <div
              ref={refDiscount}
              className="px-1.5 py-0.75 rounded-b-md bg-[#FD5656] sm:rounded-b-lg lg:px-2 lg:py-1.25"
            >
              <p className="text-[13px] sm:text-[16px] lg:text-[22px]">{`-${discount}%`}</p>
            </div>
          )}
          {tariff.is_best && (
            <div className="pt-1.5 lg:pt-2.5">
              <p className="font-gilroy text-[13px] font-medium tracking-[0.06em] text-[#FDB056] sm:text-[16px] lg:text-[22px]">
                хит!
              </p>
            </div>
          )}
        </div>
      )}
      <div
        className={clsx(
          "flex flex-col gap-3 shrink-0 sm:gap-4 lg:items-center",
          !tariff.is_best && "lg:gap-7.5",
        )}
      >
        <p className="text-[16px] font-medium leading-[1.2] sm:text-[18px] lg:text-[26px]">
          {tariff.period}
        </p>
        <div
          ref={refParentPrice}
          className="relative pb-4.25 sm:pb-4.75 lg:pb-7.25"
        >
          {prevIsDiscount && (
            <p
              ref={refPrice}
              className={clsx(
                "text-[30px] font-semibold leading-none sm:text-[34px] lg:text-[50px]",
                tariff.is_best && "text-[#FDB056]",
              )}
            >{`${tariff.price} ₽`}</p>
          )}
          <p
            ref={refFullPrice}
            className="absolute right-0 leading-[1.2] text-[#919191] line-through sm:text-[16px] lg:text-[24px]"
          >
            {`${tariff.full_price} ₽`}
          </p>
        </div>
      </div>
      <div
        className={clsx(
          "max-w-30 py-2.5 lg:max-w-full",
          !tariff.is_best && "lg:self-start",
        )}
      >
        <p className="lg:text-[16px]">{tariff.text}</p>
      </div>
    </>
  );
};
