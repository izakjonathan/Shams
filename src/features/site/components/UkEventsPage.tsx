import { ArrowIcon } from "../../../components/ArrowIcon";
import { FadeLink } from "../../../components/FadeLink";
import { SectionHeader } from "../../../components/SectionHeader";
import { safeExternalUrl, serializeJsonLd } from "../../../lib/site";
import { groupUkEvents, UK_PATH, ukEventAnchor, type UkEvent } from "../../content/event-pages";
import { publicContentRepository } from "../../content/server";
import { countryBreadcrumb, ukEventStructuredData } from "../../content/structured-data";

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

function EventList({ events, previous = false }: { events: readonly UkEvent[]; previous?: boolean }) {
  return <section className={`section ukEventsSection${previous ? " ukEventsPrevious" : ""}`} id={previous ? "previous" : "upcoming"}>
    <SectionHeader title={previous ? "Previous events" : "Upcoming events"} light={previous} reveal />
    {events.length === 0 && <p data-lower-reveal>{previous ? "There are no previous UK events to show yet." : "No UK events have been announced yet."}</p>}
    {events.map(event => {
      const ticketUrl = previous ? undefined : safeExternalUrl(event.ticketUrl);
      return <article className="ukEvent" key={event.id} id={ukEventAnchor(event.id)} data-lower-reveal>
        <h3>{event.name}</h3>
        <p>
          {event.startDate && <time dateTime={event.startDate}>{dateFormat.format(new Date(event.startDate))}</time>}
          {event.endDate && event.endDate !== event.startDate && <> – <time dateTime={event.endDate}>{dateFormat.format(new Date(event.endDate))}</time></>}
          {event.startDate && (event.venue || event.city) && " · "}
          {[event.venue, event.city].filter(Boolean).join(", ")}
        </p>
        {event.description && <p className="eventText">{event.description}</p>}
        {([
          ["Artists", event.artists],
          ["Programme", event.programme],
          ["Practical information and FAQs", event.practical],
        ] as const).filter(([, copy]) => copy).map(([label, copy]) => <section key={label}>
          <h4>{label}</h4>
          <p className="eventText">{copy}</p>
        </section>)}
        {ticketUrl && <a className="button buttonPrimary" href={ticketUrl}>Get tickets <ArrowIcon /></a>}
      </article>;
    })}
    {!previous && <FadeLink className="textLink dark" href="/#newsletter">Get updates in the newsletter <ArrowIcon /></FadeLink>}
  </section>;
}

export async function UkEventsPage() {
  const events = await publicContentRepository.getUkEvents();
  const { upcoming, previous } = groupUkEvents(events);
  return <main className="ukEvents" id="main-content" tabIndex={-1}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd([
      countryBreadcrumb("Events in UK", UK_PATH),
      ...ukEventStructuredData(events),
    ]) }} />
    <div className="openingSections paperGlowSection">
      <div className="paperGlow glowOne" aria-hidden="true" />
      <div className="paperGlow glowTwo" aria-hidden="true" />
      <section className="hero ukEventsHero" id="top">
        <div className="heroCenter">
          <p className="eyebrow">Shams for Humanity</p>
          <h1><span>Events in</span><br />UK</h1>
          <div className="heroActions">
            <FadeLink className="button buttonPrimary" href={`${UK_PATH}#upcoming`}>Upcoming events <ArrowIcon /></FadeLink>
            <FadeLink className="textLink" href={`${UK_PATH}#previous`}>Previous events <span aria-hidden="true">↓</span></FadeLink>
          </div>
        </div>
      </section>
      <EventList events={upcoming} />
    </div>
    <EventList events={previous} previous />
  </main>;
}
