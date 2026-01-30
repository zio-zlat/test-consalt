"use client";

import { DiscountContext } from "@/context/DiscountContext";
import { formatMMSS, TFormatMMSS } from "@/shared/utils";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useContext, useRef, useState } from "react";

const IconStar = () => {
  return (
    <div className="w-3.5 h-3.5 flex justify-center items-center">
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M4.99781 0.463683C5.22659 -0.154582 6.10105 -0.15458 6.32983 0.463685L7.44113 3.46694C7.51306 3.66132 7.66632 3.81458 7.8607 3.8865L10.864 4.99781C11.4822 5.22659 11.4822 6.10105 10.864 6.32983L7.8607 7.44113C7.66632 7.51306 7.51306 7.66632 7.44113 7.8607L6.32983 10.864C6.10105 11.4822 5.22659 11.4822 4.99781 10.864L3.8865 7.8607C3.81458 7.66632 3.66132 7.51306 3.46694 7.44113L0.463683 6.32983C-0.154582 6.10105 -0.15458 5.22659 0.463685 4.99781L3.46694 3.8865C3.66132 3.81458 3.81458 3.66132 3.8865 3.46694L4.99781 0.463683Z" />
      </svg>
    </div>
  );
};

interface ITimerProps {
  totalSeconds: number;
  highlightSeconds: number;
}

export const Timer = ({ totalSeconds, highlightSeconds }: ITimerProps) => {
  const [time, setTime] = useState<TFormatMMSS>(formatMMSS(totalSeconds));
  const refTimer = useRef<HTMLDivElement | null>(null);
  const { setIsDiscount } = useContext(DiscountContext);

  useGSAP(() => {
    gsap.ticker.lagSmoothing(false);

    const blinkTl = gsap
      .timeline({ paused: true })
      .set(refTimer.current, {
        color: "#FF4E4E",
      })
      .to(refTimer.current, { color: "#FFBB00", duration: 0.3 }, 0.7);

    const state = { s: totalSeconds };
    let lastSeconds = totalSeconds;
    gsap.to(state, {
      s: 0,
      duration: totalSeconds,
      ease: "none",
      onUpdate: () => {
        const seconds = Math.ceil(state.s);
        if (seconds < lastSeconds) {
          setTime(formatMMSS(seconds));

          if (seconds <= highlightSeconds && seconds !== 0) {
            blinkTl.restart();
          }

          if (seconds === 0) {
            blinkTl.pause();
          }
          lastSeconds = seconds;
        }
      },
      onComplete: () => {
        gsap.set(refTimer.current, {
          color: "white",
        });

        setIsDiscount(false);
      },
    });

    return () => gsap.ticker.lagSmoothing(500, 33);
  }, [totalSeconds, highlightSeconds]);

  return (
    <div ref={refTimer} className="flex items-center gap-2 text-[#FFBB00]">
      <IconStar />
      <div className="flex items-center gap-1.5 font-raleway text-[28px] font-bold lining-nums sm:text-[32px] lg:text-[40px]">
        <span className="leading-[1.1]">{time.MM}</span>
        <span>:</span>
        <span className="leading-[1.1]">{time.SS}</span>
      </div>
      <IconStar />
    </div>
  );
};
