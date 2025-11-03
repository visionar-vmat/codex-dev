import { useEffect } from "react";

const useScrollSpy = (selectors) => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const selector = `#${entry.target.id}`;
          const link = document.querySelector(`a[href="${selector}"]`);
          if (!link) return;
          if (entry.isIntersecting) {
            link.classList.add("is-active");
          } else {
            link.classList.remove("is-active");
          }
        });
      },
      { threshold: 0.4 }
    );

    const elements = selectors
      .map((selector) => document.querySelector(selector))
      .filter(Boolean);

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectors.join(",")]);
};

export default useScrollSpy;
