import { ITariff } from "@/shared/types";
import { TariffCard } from "@/widgets/select-tariff/ui/tariff-card/TariffCard";
import clsx from "clsx";

interface IITariffListProps {
  tariffs: ITariff[];
  selectedTariff: number;
  changeTariff: (full_price: number) => void;
}

export const TariffList = ({
  tariffs,
  selectedTariff,
  changeTariff,
}: IITariffListProps) => {
  return (
    <ul className="grid grid-cols-1 gap-1.5 sm:gap-2 lg:grid-cols-3 lg:gap-3.5">
      {tariffs.map((tariff, index) => (
        <li
          key={`${tariff.id}-${index}`}
          onClick={() => changeTariff(tariff.full_price)}
          className={clsx(
            `relative py-4.5 pl-4.5 pr-2.75 flex justify-between items-center border-2 rounded-[20px] bg-[#313637]
            cursor-pointer transition-transform duration-300 sm:pl-7.25 sm:pr-5 lg:gap-10`,
            tariff.full_price === selectedTariff //id у двух тарифов одинаковый, пришлось брать стоимость
              ? "scale-101 border-[#FDB056]"
              : "border-[#484D4E]",
            tariff.is_best
              ? "lg:pt-8.25 lg:pb-7.25 lg:pl-30.25 lg:pr-19.75 lg:justify-start lg:col-span-full lg:rounded-[34px]"
              : "lg:px-4.5 lg:pt-17.5 lg:pb-5.75 lg:flex-col lg:justify-start lg:rounded-[40px]",
          )}
        >
          <TariffCard tariff={tariff} />
        </li>
      ))}
    </ul>
  );
};
