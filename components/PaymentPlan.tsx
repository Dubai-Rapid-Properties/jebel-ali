"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { Container, Cta, Eyebrow, Section } from "./ui";
import { CheckIcon, WhatsAppIcon } from "./icons";
import { listing } from "@/content/listing";
import { whatsappHref } from "@/content/site";

const { paymentPlan } = listing;
const { schedule } = paymentPlan;

/* ----------------------------------------------------------------------
 * Every figure below is derived from `schedule` in the content file, so the
 * cards, the progress bar and the divider can never contradict the table.
 * Percentages are shares of the original developer purchase price — no
 * dirham amounts are computed or shown anywhere in this section.
 * -------------------------------------------------------------------- */

const paidPercent = schedule.reduce(
  (total, row) => (row.paid ? total + row.percent : total),
  0
);
const remainingPercent = 100 - paidPercent;
const nextInstalment = schedule.find((row) => !row.paid);
/** The "paid to date" divider is drawn after the last paid instalment. */
const lastPaidNumber = schedule.filter((row) => row.paid).at(-1)?.number;

/*
 * The schedule row and its header share these column widths. The row is a
 * flex line that wraps on mobile: the date takes the rest of the first line,
 * pushing the share and status onto a second one, which is what turns the
 * desktop table into a vertical timeline entry without duplicate markup.
 */
const COL_NUMBER = "w-7 shrink-0";
const COL_PERCENT = "w-14 shrink-0";
const COL_STATUS = "w-24 shrink-0 sm:text-right";
const RAIL = "grid grid-cols-[0.875rem_1fr] gap-x-4 sm:gap-x-6";

export default function PaymentPlan() {
  const barRef = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);

  // Fills once, when the bar scrolls in — same guards as the stat counters.
  useEffect(() => {
    const node = barRef.current;
    if (!node) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setFilled(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setFilled(true);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const cards = [
    { label: paymentPlan.cards.paid, value: `${paidPercent}%`, meta: null },
    { label: paymentPlan.cards.remaining, value: `${remainingPercent}%`, meta: null },
    {
      label: paymentPlan.cards.next,
      value: nextInstalment ? `${nextInstalment.percent}%` : "—",
      meta: nextInstalment?.dateLong ?? null,
      accent: true,
    },
  ];

  return (
    <Section id="payment-plan" tone="sand">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <Eyebrow className="text-ink-mute">{paymentPlan.eyebrow}</Eyebrow>
            <h2 className="mt-7 text-[clamp(2rem,5.5vw,3.5rem)] leading-[1.08]">
              {paymentPlan.heading}
            </h2>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6 lg:col-start-7">
            <p className="text-[1.0625rem] leading-[1.85] text-ink-soft">
              {paymentPlan.sub}
            </p>
          </Reveal>
        </div>

        {/* Summary cards — the three numbers a buyer wants before the detail */}
        <Reveal delay={60} className="mt-14 sm:mt-16">
          <dl className="grid gap-4 sm:grid-cols-3 sm:gap-6">
            {cards.map((card) => (
              <div
                key={card.label}
                className={`border bg-sand-50 px-6 py-7 sm:px-7 sm:py-8 ${
                  card.accent ? "border-accent/35" : "border-ink/12"
                }`}
              >
                <dt className="eyebrow text-ink-mute">{card.label}</dt>
                <dd
                  className={`mt-4 font-serif text-[2.5rem] font-light leading-none ${
                    card.accent ? "text-accent-text" : "text-ink"
                  }`}
                >
                  {card.value}
                  {card.meta && (
                    <span className="mt-2.5 block text-[0.9375rem] leading-snug text-ink-soft">
                      {card.meta}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* The full schedule */}
        <Reveal delay={100} className="mt-8 sm:mt-10">
          <div className="border border-ink/12 bg-sand-50 px-6 py-8 sm:px-10 sm:py-10">
            {/* Progress */}
            <div ref={barRef}>
              <p className="eyebrow text-ink-mute">
                <span className="text-accent-text">{paidPercent}%</span>{" "}
                {paymentPlan.progressLabel}
              </p>
              <div
                className="mt-3.5 h-1.5 w-full overflow-hidden bg-ink/10"
                role="progressbar"
                aria-valuenow={paidPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${paidPercent}% ${paymentPlan.progressLabel}`}
              >
                <div
                  className="h-full bg-accent transition-[width] duration-[1400ms] ease-out"
                  style={{ width: filled ? `${paidPercent}%` : "0%" }}
                />
              </div>
            </div>

            {/* Column headings — the rows carry their own labels for screen readers */}
            <div
              className={`mt-10 hidden border-b border-ink/12 pb-3 sm:grid ${RAIL}`}
              aria-hidden="true"
            >
              <span />
              <div className="flex items-center gap-x-6">
                <span className={`eyebrow text-ink-mute ${COL_NUMBER}`}>#</span>
                <span className="eyebrow flex-1 text-ink-mute">
                  {paymentPlan.columns.date}
                </span>
                <span className={`eyebrow text-ink-mute ${COL_PERCENT}`}>
                  {paymentPlan.columns.percent}
                </span>
                <span className={`eyebrow text-ink-mute ${COL_STATUS}`}>
                  {paymentPlan.columns.status}
                </span>
              </div>
            </div>

            {/* The rail runs the height of the list, behind the markers */}
            <ol className="relative mt-2 sm:mt-0">
              <span
                className="absolute left-[0.4375rem] top-6 bottom-6 w-px -translate-x-1/2 bg-ink/12"
                aria-hidden="true"
              />

              {schedule.map((row) => (
                <li key={row.number}>
                  <div
                    className={`items-start border-b border-ink/10 py-4 sm:items-center sm:py-5 ${RAIL}`}
                  >
                    {/* Marker: hollow and grey once paid, solid accent while outstanding */}
                    <span
                      className={`relative mt-1.5 block h-3.5 w-3.5 rounded-full sm:mt-0 ${
                        row.paid
                          ? "border border-ink/25 bg-sand-50"
                          : "bg-accent ring-4 ring-accent/15"
                      }`}
                      aria-hidden="true"
                    />

                    <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 sm:flex-nowrap sm:items-center">
                      <span
                        className={`text-[0.6875rem] font-medium tabular-nums tracking-[0.06em] ${COL_NUMBER} ${
                          row.paid ? "text-ink-mute" : "text-ink"
                        }`}
                      >
                        <span className="sr-only">
                          {paymentPlan.columns.number}{" "}
                        </span>
                        {row.number}
                      </span>

                      <span
                        className={`flex-1 text-[0.9375rem] ${
                          row.paid ? "text-ink-mute" : "text-ink"
                        }`}
                      >
                        {row.date}
                      </span>

                      <span
                        className={`font-serif text-2xl font-light leading-none ${
                          COL_PERCENT
                        } ${row.paid ? "text-ink-mute" : "text-ink"}`}
                      >
                        {row.percent}%
                      </span>

                      <span
                        className={`eyebrow ml-auto inline-flex items-center gap-2 sm:ml-0 sm:justify-end ${COL_STATUS} ${
                          row.paid ? "text-ink-mute" : "text-accent-text"
                        }`}
                      >
                        {row.paid && (
                          <CheckIcon className="h-3.5 w-3.5 shrink-0" />
                        )}
                        {row.paid
                          ? paymentPlan.status.paid
                          : paymentPlan.status.remaining}
                      </span>
                    </div>
                  </div>

                  {/* The halfway marker, drawn after the last paid instalment */}
                  {row.number === lastPaidNumber && (
                    <div
                      className={`border-b border-ink/10 py-4 sm:py-5 ${RAIL}`}
                      aria-hidden="true"
                    >
                      <span className="relative mt-1.5 block h-3.5 w-0.5 justify-self-center bg-accent sm:mt-0" />
                      <div className="flex items-center gap-4">
                        <span className="eyebrow shrink-0 whitespace-nowrap text-accent-text">
                          {paidPercent}% {paymentPlan.milestoneLabel}
                        </span>
                        <span className="h-px flex-1 bg-accent/30" />
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ol>

            <p className="mt-7 max-w-3xl text-[0.75rem] leading-relaxed text-ink-mute">
              {paymentPlan.disclaimer}
            </p>
          </div>
        </Reveal>

        <Reveal delay={140} className="mt-10">
          <Cta
            href={whatsappHref(paymentPlan.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {paymentPlan.cta}
          </Cta>
        </Reveal>
      </Container>
    </Section>
  );
}
