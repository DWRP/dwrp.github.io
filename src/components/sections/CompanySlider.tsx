"use client";

import {
  Children,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

type CompanySliderProps = {
  children: ReactNode;
  labels: {
    prev: string;
    next: string;
    goTo: string[];
    region: string;
    carousel: string;
  };
};

export function CompanySlider({ children, labels }: CompanySliderProps) {
  const slides = Children.toArray(children);
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduced = usePrefersReducedMotion();
  const labelId = useId();
  const [active, setActive] = useState(0);
  const [canScroll, setCanScroll] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setCanScroll(max > 2);
    setAtStart(track.scrollLeft <= 2);
    setAtEnd(track.scrollLeft >= max - 2);

    const trackLeft = track.getBoundingClientRect().left;
    let closest = 0;
    let closestDistance = Number.POSITIVE_INFINITY;
    slideRefs.current.forEach((slide, index) => {
      if (!slide) return;
      const distance = Math.abs(slide.getBoundingClientRect().left - trackLeft);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = index;
      }
    });
    setActive(closest);
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const slide = slideRefs.current[index];
      if (!track || !slide) return;
      const next = Math.max(0, Math.min(index, slides.length - 1));
      const left =
        slide.getBoundingClientRect().left -
        track.getBoundingClientRect().left +
        track.scrollLeft;
      track.scrollTo({
        left,
        behavior: reduced ? "auto" : "smooth",
      });
      setActive(next);
    },
    [reduced, slides.length],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateEdges();
    const resize = new ResizeObserver(updateEdges);
    resize.observe(track);

    track.addEventListener("scroll", updateEdges, { passive: true });
    return () => {
      resize.disconnect();
      track.removeEventListener("scroll", updateEdges);
    };
  }, [slides.length, updateEdges]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToIndex(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToIndex(active - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      scrollToIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      scrollToIndex(slides.length - 1);
    }
  };

  return (
    <div className="relative">
      <div
        ref={trackRef}
        role="region"
        aria-roledescription={labels.carousel}
        aria-labelledby={labelId}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&::-webkit-scrollbar]:hidden"
      >
        <span id={labelId} className="sr-only">
          {labels.region}
        </span>
        {slides.map((slide, index) => (
          <div
            key={index}
            ref={(node) => {
              slideRefs.current[index] = node;
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} / ${slides.length}`}
            className="w-full min-w-0 shrink-0 snap-start md:w-[calc(50%-0.5rem)]"
          >
            {slide}
          </div>
        ))}
      </div>

      {canScroll && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={labels.prev}
            disabled={atStart}
            onClick={() => scrollToIndex(active - 1)}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </Button>
          <div className="flex items-center gap-2">
            {slides.map((_, index) => {
              const selected = index === active;
              return (
                <button
                  key={index}
                  type="button"
                  aria-label={labels.goTo[index] ?? `${index + 1}`}
                  aria-current={selected ? "true" : undefined}
                  onClick={() => scrollToIndex(index)}
                  className="rounded-full p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {reduced ? (
                    <span
                      className={cn(
                        "block h-2.5 rounded-full bg-primary/30",
                        selected ? "w-6 bg-primary" : "w-2.5",
                      )}
                    />
                  ) : (
                    <motion.span
                      className="block h-2.5 rounded-full bg-primary"
                      animate={{
                        width: selected ? 24 : 10,
                        opacity: selected ? 1 : 0.35,
                      }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={labels.next}
            disabled={atEnd}
            onClick={() => scrollToIndex(active + 1)}
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </Button>
        </div>
      )}
    </div>
  );
}
