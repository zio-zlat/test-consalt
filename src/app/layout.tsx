import clsx from "clsx";
import "./globals.css";
import { Montserrat, Raleway } from "next/font/google";
import localFont from "next/font/local";

const montserrat = Montserrat({
  weight: ["400", "500", "600", "700"],
  subsets: ["cyrillic"],
});

const raleway = Raleway({
  weight: "700",
  subsets: ["cyrillic"],
  variable: "--font-raleway",
});

const gilroy = localFont({
  src: "./fonts/Gilroy.ttf",
  variable: "--font-gilroy",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ru"
      className={clsx(montserrat.className, gilroy.variable, raleway.variable)}
    >
      <body className="relative text-[14px] leading-[1.3] font-normal text-white bg-[#232829]">
        {children}
      </body>
    </html>
  );
}
