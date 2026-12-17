"use client";
import { TimelineContent } from "@/components/ui/timeline-animation";
import Image from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export type Testimonial = {
  quote: string[];
  name: string;
  role: string;
  photo: string;
};

type Tone = "grid" | "accent" | "plain";

// The three columns of the original bento: each card's tone and how much of its column it takes
export type TestimonialColumn = { tone: Tone; grow?: number; item: Testimonial }[];

const GRID_BG =
  "absolute inset-0 bg-[linear-gradient(to_right,#93a6c91f_1px,transparent_1px),linear-gradient(to_bottom,#93a6c91f_1px,transparent_1px)] bg-[size:50px_56px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]";

const revealVariants = {
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { delay: i * 0.4, duration: 0.5 },
  }),
  hidden: { filter: "blur(10px)", y: -20, opacity: 0 },
};

function ClientFeedback({
  title,
  subtitle,
  columns,
}: {
  title: string;
  subtitle: React.ReactNode;
  columns: TestimonialColumn[];
}) {
  const testimonialRef = useRef<HTMLDivElement>(null);
  let order = 0;

  return (
    <div className="relative w-full py-14" ref={testimonialRef}>
      <article className="mx-auto max-w-screen-md space-y-2 text-center">
        <TimelineContent
          as="h2"
          className="font-display text-3xl font-semibold xl:text-4xl"
          animationNum={0}
          customVariants={revealVariants}
          timelineRef={testimonialRef}
        >
          {title}
        </TimelineContent>
        <TimelineContent
          as="p"
          className="mx-auto text-muted-foreground"
          animationNum={1}
          customVariants={revealVariants}
          timelineRef={testimonialRef}
        >
          {subtitle}
        </TimelineContent>
      </article>

      <div className="flex w-full flex-col gap-2 pt-10 pb-4 lg:grid lg:grid-cols-3 lg:py-10">
        {columns.map((column, c) => (
          <div key={c} className="flex h-full flex-col gap-2">
            {column.map(({ tone, grow, item }) => (
              <TimelineContent
                key={item.name}
                animationNum={order++}
                customVariants={revealVariants}
                timelineRef={testimonialRef}
                className={cn(
                  "relative flex flex-col justify-between overflow-hidden rounded-lg border p-5",
                  grow === 7 ? "lg:grow-[7]" : grow === 3 ? "lg:grow-[3]" : "lg:grow",
                  tone === "accent"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-card-foreground"
                )}
              >
                {tone === "grid" && <div className={GRID_BG} />}
                <article className="relative mt-auto">
                  <blockquote className="space-y-3 text-[15px] leading-relaxed">
                    {item.quote.map((paragraph, p) => (
                      <p key={p}>
                        {p === 0 && "“"}
                        {paragraph}
                        {p === item.quote.length - 1 && "”"}
                      </p>
                    ))}
                  </blockquote>
                  <div className="flex items-end justify-between gap-4 pt-5">
                    <div>
                      <p className="font-display text-lg font-semibold">{item.name}</p>
                      <p className={cn("text-sm", tone === "accent" ? "text-primary-foreground/80" : "text-muted-foreground")}>
                        {item.role}
                      </p>
                    </div>
                    <Image
                      src={item.photo}
                      alt={item.name}
                      width={160}
                      height={160}
                      className="h-14 w-14 shrink-0 rounded-xl object-cover lg:h-16 lg:w-16"
                    />
                  </div>
                </article>
              </TimelineContent>
            ))}
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute bottom-4 left-0 h-16 w-full border-b-2 border-border">
        <div className="relative mx-auto h-full w-full before:absolute before:-bottom-2 before:-left-2 before:h-4 before:w-4 before:border before:border-border before:bg-card after:absolute after:-right-2 after:-bottom-2 after:h-4 after:w-4 after:border after:border-border after:bg-card" />
      </div>
    </div>
  );
}

export default ClientFeedback;
