import { gsap } from "gsap";

export const animateCards = () => {
  gsap.from(".document-card", {
    y: 40,
    opacity: 0,
    stagger: 0.08,
    duration: 0.45,
    ease: "power3.out",
  });
};