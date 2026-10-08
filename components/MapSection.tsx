import Reveal from "./Reveal";
import { Container, Eyebrow, Section } from "./ui";
import { listing } from "@/content/listing";
import { mapEmbedHref, mapLinkHref } from "@/content/site";

const { mapSection } = listing;

/**
 * Google Maps embed for the frond.
 *
 * Deliberately a plain iframe against the keyless
 * maps.google.com/maps?…&output=embed endpoint: the site ships as a static
 * export to shared hosting, so there is no server to hold an API key and
 * nothing to inject one at build time. Coordinates and zoom come from
 * `site.map`.
 *
 * The frame is pinned at a fixed height and the placeholder sits behind the
 * iframe rather than being swapped out for it, so the layout never shifts —
 * and if the embed is blocked (corporate proxy, tracking blocker, no
 * network) the placeholder stays visible instead of leaving a white hole.
 * The "Open in Google Maps" link below is the escape hatch in that case,
 * which is also why this needs no client-side JavaScript.
 */
export default function MapSection() {
  return (
    <Section id="map" tone="sand">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <Eyebrow className="text-ink-mute">{mapSection.eyebrow}</Eyebrow>
            <h2 className="mt-7 text-[clamp(2rem,5.5vw,3.5rem)] leading-[1.08]">
              {mapSection.heading}
            </h2>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6 lg:col-start-7">
            <p className="text-[1.0625rem] leading-[1.85] text-ink-soft">
              {mapSection.sub}
            </p>
          </Reveal>
        </div>

        <Reveal delay={60} className="mt-14 sm:mt-16">
          <div className="relative h-[320px] w-full overflow-hidden border border-ink/12 bg-sand-50 sm:h-[500px]">
            {/* Sits behind the iframe: reserves the space, and shows through
                if the embed never loads. */}
            <div
              className="absolute inset-0 flex items-center justify-center bg-sand-200"
              aria-hidden="true"
            >
              <span className="eyebrow text-ink-mute">{mapSection.loading}</span>
            </div>

            <iframe
              src={mapEmbedHref()}
              title={mapSection.iframeTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <p className="text-[0.8125rem] text-ink-mute">{mapSection.caption}</p>
            <a
              href={mapLinkHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow border-b border-accent pb-1 text-accent-text transition-opacity hover:opacity-70"
            >
              {mapSection.link}
            </a>
          </div>
        </Reveal>

        {/*
          Hairline grid: the 1px gaps let the container's background read as
          dividers, so this is a row of cards on desktop and a clean divided
          list on a phone without a second set of markup.
        */}
        <Reveal delay={120} className="mt-12 sm:mt-14">
          <dl className="grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-3 lg:grid-cols-5">
            {mapSection.driveTimes.map((item) => (
              <div
                key={item.place}
                className="flex items-baseline justify-between gap-4 bg-sand-50 px-5 py-4 sm:block sm:px-6 sm:py-7"
              >
                <dt className="eyebrow text-ink-mute sm:min-h-[2.6em]">
                  {item.place}
                </dt>
                <dd className="shrink-0 font-serif text-xl font-light text-ink sm:mt-4 sm:text-2xl">
                  <span className="text-[0.6875rem] font-sans tracking-[0.06em] text-ink-mute">
                    approx.
                  </span>{" "}
                  {item.minutes} min
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 text-[0.75rem] leading-relaxed text-ink-mute">
            {mapSection.driveNote}
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
