import type { CSSProperties } from "react";
import { countryBreadcrumb, eventStructuredData } from "../../content/structured-data";
import { FadeLink } from "../../../components/FadeLink";
import { SunMark } from "../../../components/SunMark";
import { ArrowIcon } from "../../../components/ArrowIcon";
import { FaqAccordion } from "./FaqAccordion";
import { ProgrammeExplorer } from "./ProgrammeExplorer";
import { SectionHeader } from "../../../components/SectionHeader";
import { TicketSection } from "./TicketSection";
import { DENMARK_PATH } from "../../content/event-pages";
import { publicContentRepository } from "../../content/server";
import { safeExternalUrl, serializeJsonLd } from "../../../lib/site";

export async function DenmarkPage() {
  const [artists, faqs, programme, tickets, home, event] = await Promise.all([
    publicContentRepository.getArtists(),
    publicContentRepository.getFaqs(),
    publicContentRepository.getProgramme(),
    publicContentRepository.getTickets(),
    publicContentRepository.getHome(),
    publicContentRepository.getDenmarkEvent(),
  ]);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  const ticketUrl = safeExternalUrl(event.ticketUrl) ?? safeExternalUrl(process.env.NEXT_PUBLIC_TICKET_URL);

  return (
    <main id="main-content" tabIndex={-1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd([countryBreadcrumb("Events in Denmark", DENMARK_PATH), eventStructuredData(event, artists, tickets, ticketUrl)]) }} />
      <div className="openingSections paperGlowSection">
        <div className="paperGlow glowOne" aria-hidden="true" />
        <div className="paperGlow glowTwo" aria-hidden="true" />
        <div className="paperGlow glowThree" aria-hidden="true" />
      <section className="hero" id="top">
        <div className="heroMeta topLeft"><span>{home.hero.edition}</span><span>{home.hero.descriptor}</span></div>
        <div className="heroCenter">
          <p className="eyebrow">{home.hero.eyebrow}</p>
          <h1>{["Events in", "Denmark"].map((line, index) => (
            <span className="heroTitleLine" key={`${index}-${line}`} style={{ "--hero-line-index": Math.min(index, 3) } as CSSProperties}><span>{line}</span></span>
          ))}</h1>
          <p className="heroEventDetails"><time dateTime={event.isoStart}>{event.date}</time><SunMark className="heroSunMark" /><span>{event.city}</span></p>
          <div className="heroActions">
            <FadeLink className="button buttonPrimary" href={`${DENMARK_PATH}#tickets`}>{home.hero.primaryAction} <ArrowIcon /></FadeLink>
            <FadeLink className="textLink" href={`${DENMARK_PATH}#info`}>{home.hero.secondaryAction} <span aria-hidden="true">↓</span></FadeLink>
          </div>
        </div>
        <div className="heroBottom">
          <p>{home.hero.footerLineOne}<br/>{home.hero.footerLineTwo}</p>
          <div className="scrollCue"><span>Scroll to explore</span><div className="scrollLine"/></div>
        </div>
      </section>

        <nav className="eventSectionLinks" aria-label="Denmark event sections">
          <FadeLink className="textLink" href={`${DENMARK_PATH}#lineup`}>Artists</FadeLink>
          <FadeLink className="textLink" href={`${DENMARK_PATH}#programme`}>Programme</FadeLink>
          <FadeLink className="textLink" href={`${DENMARK_PATH}#faq`}>FAQs</FadeLink>
        </nav>
      </div>

      <section className="lineup section paperGlowSection" id="lineup">
        <div className="paperGlow glowOne" aria-hidden="true" />
        <div className="paperGlow glowTwo" aria-hidden="true" />
        <div className="paperGlow glowThree" aria-hidden="true" />
        <SectionHeader
          index="02 — ARTISTS"
          title={home.lineup.title}
          description={home.lineup.description}
          reveal
        />
        <div className="artistList">
          {artists.map((artist, index) => (
            <article className="artistRow" data-lower-reveal id={`artist-${artist.slug}`} key={artist.slug}>
              <span className="artistNumber">{String(index + 1).padStart(2, "0")}</span>
              <FadeLink
                className="artistRowLink"
                href={`/artists/${artist.slug}`}
                transitionKind="artist-open"
                aria-label={`View ${artist.name} artist page`}
              >
                <div className="artistRowIdentity">
                  <h3>{artist.name}</h3>
                  <span className="artistMobileMeta">{artist.type} · {artist.stage}</span>
                </div>
                <span className="artistArrow" aria-hidden="true"><ArrowIcon /></span>
              </FadeLink>
              <span>{artist.type}</span>
              <span>{artist.time}</span>
              <span>{artist.stage}</span>
            </article>
          ))}
        </div>
        <p className="lineupNote" data-lower-reveal>{home.lineup.note}</p>
      </section>

      <section className="eventInfo" id="info">
        <div className="infoIntro" data-lower-reveal>
          <div className="sectionIndex light">03 — EVENT INFO</div>
          <h2>Everything you need for the day.</h2>
          <p>Designed to feel easy from arrival to the final track.</p>
        </div>
        <div className="infoCards">
          <article data-lower-reveal><span>01</span><h3>Date & time</h3><p>{event.date}<br/>{event.timeRange}</p></article>
          <article data-lower-reveal><span>02</span><h3>Location</h3><p>{event.city}<br/>{event.venue}{event.travel && <><br/>{event.travel}</>}</p></article>
          <article data-lower-reveal><span>03</span><h3>Experience</h3><p className="eventText">{event.experience}</p></article>
          <article data-lower-reveal><span>04</span><h3>Access</h3><p className="eventText">{event.access}</p></article>
        </div>
      </section>

      <section className="programme section paperGlowSection" id="programme">
        <div className="paperGlow glowOne" aria-hidden="true" />
        <div className="paperGlow glowTwo" aria-hidden="true" />
        <div className="paperGlow glowThree" aria-hidden="true" />
        <SectionHeader
          index="04 — PROGRAMME"
          title={home.programme.title}
          description={home.programme.description}
          reveal
        />
        <ProgrammeExplorer entries={programme} />
      </section>

      <TicketSection tickets={tickets} ticketUrl={ticketUrl} />

      <section className="faq section paperGlowSection" id="faq">
        <div className="paperGlow glowOne" aria-hidden="true" />
        <div className="paperGlow glowTwo" aria-hidden="true" />
        <div className="paperGlow glowThree" aria-hidden="true" />
        <SectionHeader index="06 — PRACTICAL" title={home.faq.title} reveal />
        <FaqAccordion faqs={faqs} />
        {faqs.length > 0 && <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
        />}
      </section>

    </main>
  );
}
