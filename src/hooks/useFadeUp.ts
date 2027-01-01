import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function useFadeUp() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".fade-upwards", {
        y: 25,
        autoAlpha: 0,
        duration: 0.6,
        stagger: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: container },
  );
  return container;
}
