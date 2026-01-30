import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState } from "react";
import { Flip } from "gsap/all";

gsap.registerPlugin(Flip);

export const useDiscount = (isDiscount: boolean) => {
  const [prevIsDiscount, setPrevIsDiscount] = useState<boolean>(isDiscount);
  const refDiscount = useRef<HTMLDivElement | null>(null);
  const refParentPrice = useRef<HTMLDivElement | null>(null);
  const refPrice = useRef<HTMLParagraphElement | null>(null);
  const refFullPrice = useRef<HTMLParagraphElement | null>(null);

  useGSAP(() => {
    if (!isDiscount) {
      gsap
        .timeline()
        .to(refDiscount.current, {
          transformOrigin: "top left",
          rotateZ: 45,
          duration: 0.7,
          ease: "bounce.out",
        })
        .to(refDiscount.current, {
          yPercent: 200,
          opacity: 0,
          duration: 0.6,
          ease: "power1.in",
        })
        .to(
          refPrice.current,
          {
            textDecoration: "line-through",
            color: "#FD5656",
            duration: 0.4,
            ease: "power1.in",
          },
          "<",
        )
        .to(refPrice.current, {
          opacity: 0,
          duration: 0.2,
          ease: "power1.in",
          onComplete: () => {
            const priceClasses = refPrice.current!.className;

            const state = Flip.getState(refFullPrice.current, {
              props: "color,fontSize,lineHeight",
            });

            gsap.set(refFullPrice.current, {
              position: "absolute",
              top: 0,
              right: 0,
              className: priceClasses,
              whiteSpace: "nowrap",
            });

            Flip.from(state, {
              duration: 1,
              onUpdate: () => {
                const widthParent = refParentPrice.current!.offsetWidth;
                const widthFullPrice = refFullPrice.current!.offsetWidth;

                if (widthFullPrice > widthParent) {
                  gsap.set(refParentPrice.current, {
                    width: widthFullPrice,
                  });
                }
              },
              onComplete: () => {
                gsap.set(refPrice.current, {
                  height: 0,
                });
                gsap.set(refFullPrice.current, {
                  position: "static",
                });
                gsap.set(refParentPrice.current, {
                  width: "auto",
                });

                setPrevIsDiscount(isDiscount);
              },
            });
          },
        });
    }
  }, [isDiscount]);

  return {
    prevIsDiscount,
    refDiscount,
    refFullPrice,
    refParentPrice,
    refPrice,
  };
};
