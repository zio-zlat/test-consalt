"use client";

import Image from "next/image";
import { TariffList } from "./ui/tariff-list/TariffList";
import { ITariff } from "@/shared/types";
import { CheckboxInput } from "@/shared/ui/checkbox-input/CheckboxInput";
import { useMemo, useState } from "react";
import { Button } from "@/shared/ui/button/Button";
import Link from "next/link";

interface ISelectTariffProps {
  tariffs: ITariff[];
}

export const SelectTariff = ({ tariffs }: ISelectTariffProps) => {
  const sortTariff = useMemo(() => {
    return [...tariffs].sort((a, b) => b.price - a.price);
  }, [tariffs]);

  //Пришлось сохранять полную цену, так как у двух тарифов в API одинаковый id. В реальном проекте лучше брать id
  const [selectedTariff, setSelectedTariff] = useState<number>(
    sortTariff[0].full_price,
  );
  const [isAgree, setIsAgree] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  const changeTariff = (full_price: number) => {
    setSelectedTariff(full_price);
  };

  const toggleIsAgree = () => {
    if (error) setError(false);
    setIsAgree((prev) => !prev);
  };

  const clickButton = () => {
    if (!isAgree) setError(true);
  };

  return (
    <section>
      <div className="mb-6 sm:mb-5 sm:pr-7.75 lg:mb-27.5">
        <p className="text-[22px] leading-[1.1] font-bold tracking-[0.01em] sm:text-[24px] lg:text-[40px]">
          Выбери подходящий для себя{" "}
          <span className="text-[#FDB056]">тариф</span>
        </p>
      </div>
      <div className="flex flex-col justify-between lg:flex-row">
        <div className="max-lg:mx-auto max-w-25 shrink-0 sm:max-w-31 lg:max-w-95.25 lg:mt-13">
          <Image
            src={"/image/man.png"}
            alt="Так выглядит человек, купивший наш продукт"
            width={381}
            height={767}
          />
        </div>
        <div className="max-w-187">
          <TariffList
            tariffs={sortTariff}
            selectedTariff={selectedTariff}
            changeTariff={changeTariff}
          />
          <div className="max-w-125 mt-2.5 py-3.5 pl-3 pr-7.5 flex gap-1.5 rounded-2xl bg-[#2D3233] sm:mt-3 lg:mt-5 lg:py-4.5 lg:px-5 lg:gap-2">
            <div className="w-5.5 h-6 flex justify-center items-center shrink-0 lg:w-6 lg:h-6.5">
              <img src={"/image/exc-mark.svg"} alt="" aria-hidden />
            </div>
            <p className="text-[12px] lg:text-[16px]">
              Следуя плану на 3 месяца и более, люди получают в 2 раза лучший
              результат, чем за 1 месяц
            </p>
          </div>
          <CheckboxInput
            id="terms"
            name="terms"
            label={
              <>
                Я согласен с{" "}
                <Link
                  href={{ pathname: "/" }}
                  className="underline"
                  target="_blank"
                >
                  офертой рекуррентных платежей
                </Link>{" "}
                и{" "}
                <Link
                  href={{ pathname: "/" }}
                  className="underline"
                  target="_blank"
                >
                  Политикой конфиденциальности
                </Link>
              </>
            }
            checked={isAgree}
            error={error}
            onChange={toggleIsAgree}
            className="max-w-162.5 mt-4 flex items-start gap-2.5 sm:mt-6 sm:gap-3 lg:mt-7.5"
          />
          <Button
            onClick={clickButton}
            className="max-w-88 w-full mt-4 py-4 cursor-pointer sm:max-lg:mt-5 sm:py-5"
          >
            <span className="text-[18px] font-bold text-[#191E1F] lg:text-[20px]">
              Купить
            </span>
          </Button>
          <div className="mt-2.5 sm:mt-5 lg:mt-3.5">
            <p className="text-[10px] leading-[1.2] text-[#9B9B9B] lg:text-[14px]">
              Нажимая кнопку «Купить», Пользователь соглашается на разовое
              списание денежных средств для получения пожизненного доступа к
              приложению. Пользователь соглашается, что данные
              кредитной/дебетовой карты будут сохранены дляосуществления покупок
              дополнительных услуг сервиса в случае желания пользователя.
            </p>
          </div>
        </div>
      </div>
      <div className="mt-5 py-3 px-2.5 flex flex-col gap-2.5 border border-[#484D4E] rounded-[20px] sm:mt-6 lg:mt-16.5 lg:p-5 lg:gap-7.5 lg:rounded-[30px]">
        <div className="w-fit pt-2.5 pb-2.5 px-4.25 border border-[#81FE95] rounded-[30px] lg:pt-4 lg:pb-4.5 lg:px-7.5">
          <p className="text-[16px] leading-[1.2] font-medium text-[#81FE95] sm:text-[18px] lg:text-[28px]">
            гарантия возврата 30 дней
          </p>
        </div>
        <p className="max-sm:text-[13px] text-[#DCDCDC] lg:text-[24px]">
          Мы уверены, что наш план сработает для тебя и ты увидишь видимые
          результаты уже через 4 недели! Мы даже готовы полностью вернуть твои
          деньги в течение 30 дней с момента покупки, если ты не получишь
          видимых результатов.
        </p>
      </div>
    </section>
  );
};
