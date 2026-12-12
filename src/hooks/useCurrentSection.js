import { useEffect, useState } from "react";

export default function useCurrentSection(navigation) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const destinations = navigation
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);
    let frame = 0;

    function update() {
      frame = 0;
      const guideline = Math.min(260, window.innerHeight * 0.36);
      const viewportBottom = Math.ceil(window.scrollY + window.innerHeight);
      const atPageEnd = viewportBottom >= document.documentElement.scrollHeight;
      const section = atPageEnd
        ? destinations.at(-1)
        : destinations.findLast((destination) => destination.getBoundingClientRect().top <= guideline);
      setActive(section?.id ?? null);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    // A fragment can be resolved by the browser before React mounts the sections.
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [navigation]);

  return active;
}
