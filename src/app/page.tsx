import { DiscountProvider } from "@/context/DiscountContext";
import { ITariff } from "@/shared/types";
import { SelectTariff } from "@/widgets/select-tariff/SelectTariff";
import { Timer } from "@/widgets/timer/Timer";
import { notFound } from "next/navigation";

async function fetchTariffs(): Promise<ITariff[]> {
  const res: Response = await fetch(
    "https://t-core.fit-hub.pro/Test/GetTariffs",
  );
  if (!res.ok) {
    notFound();
  }

  return res.json();
}

export default async function Home() {
  const tariffs: ITariff[] = await fetchTariffs();
  if (!tariffs) {
    notFound();
  }

  return (
    <DiscountProvider>
      <header className="fixed w-full flex justify-center bg-[#1D5B43] z-10">
        <div className="py-2 flex flex-col items-center gap-1">
          <p className="font-semibold sm:text-[18px] lg:text-[24px]">
            Успейте открыть пробную неделю
          </p>
          <Timer totalSeconds={120} highlightSeconds={30} />
        </div>
      </header>
      <main className="max-w-304 mx-auto pt-23.5 pb-4 px-4 sm:pt-26.25 sm:pb-7.5 lg:pt-38.25 lg:pb-37.5 lg:px-0">
        <SelectTariff tariffs={tariffs} />
      </main>
    </DiscountProvider>
  );
}
