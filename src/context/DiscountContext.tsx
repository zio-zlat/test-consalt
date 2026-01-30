"use client";

import { createContext, useState } from "react";

interface IDiscountContext {
  isDiscount: boolean;
  setIsDiscount: (isDiscount: boolean) => void;
}

export const DiscountContext = createContext<IDiscountContext>({
  isDiscount: false,
  setIsDiscount: () => {},
});

export const DiscountProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [isDiscount, setIsDiscount] = useState(true);

  return (
    <DiscountContext.Provider value={{ isDiscount, setIsDiscount }}>
      {children}
    </DiscountContext.Provider>
  );
};
