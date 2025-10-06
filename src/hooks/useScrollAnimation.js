import { useEffect } from "react";

export const useScrollAnimation = () => {
  useEffect(() => {
    const cards = document.querySelectorAll(".scrollCard");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((card) => observer.observe(card));
  }, []);
};
