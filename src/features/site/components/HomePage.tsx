import type { CSSProperties } from "react";
import { FadeLink } from "../../../components/FadeLink";
import { SunMark } from "../../../components/SunMark";
import { ArrowIcon } from "../../../components/ArrowIcon";
import { DENMARK_PATH, UK_PATH } from "../../content/event-pages";
import { publicContentRepository } from "../../content/server";
import { siteStructuredData } from "../../content/structured-data";
import { serializeJsonLd } from "../../../lib/site";
import { EventGallery } from "./EventGallery";
import { LegacyEventLink } from "./LegacyEventLink";
import { NewsletterForm } from "./NewsletterForm";

export async function HomePage() {
  const [gallery, home] = await Promise.all([
    publicContentRepository.getGallery(),
    publicContentRepository.getHome(),
  ]);

  return (
    <main id="main-content" tabIndex={-1}>
      <LegacyEventLink />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteStructuredData()) }} />
      <div className="openingSections paperGlowSection">
        <div className="paperGlow glowOne" aria-hidden="true" />
        <div className="paperGlow glowTwo" aria-hidden="true" />
        <div className="paperGlow glowThree" aria-hidden="true" />
      <section className="hero" id="top">
        <div className="heroMeta topLeft"><span>{home.hero.descriptor}</span></div>
        <div className="heroCenter">
          <p className="eyebrow">{home.hero.eyebrow}</p>
          <h1>{home.hero.titleLines.map((line, index) => (
            <span className="heroTitleLine" key={`${index}-${line}`} style={{ "--hero-line-index": Math.min(index, 3) } as CSSProperties}><span>{line}</span></span>
          ))}</h1>
          <div className="heroActions">
            <FadeLink className="button buttonPrimary" href={DENMARK_PATH}>Events in Denmark <ArrowIcon /></FadeLink>
            <FadeLink className="textLink" href={UK_PATH}>Events in UK <ArrowIcon /></FadeLink>
          </div>
        </div>
        <div className="heroBottom">
          <p>{home.hero.footerLineTwo}</p>
          <div className="scrollCue"><span>Scroll to explore</span><div className="scrollLine"/></div>
        </div>
      </section>

      <section className="statement section" id="about">
        <div className="sectionIndex sunSectionIndex" data-lower-reveal><SunMark />01 — ABOUT</div>
        <div className="statementGrid">
          <h2 data-lower-reveal>{home.about.heading}</h2>
          <div data-lower-reveal>
            <p className="lead">{home.about.lead}</p>
            <p>{home.about.body}</p>
            <FadeLink className="textLink dark" href="/#mission">Our mission <ArrowIcon /></FadeLink>
          </div>
        </div>
      </section>

      </div>

      <section className="manifesto darkGlowSection" id="mission">
        <div className="darkGlow darkGlowOne" aria-hidden="true" />
        <div className="manifestoSun" aria-hidden="true"><SunMark /></div>
        <p className="verticalText">SHAMS MEANS SUN</p>
        <div className="manifestoContent" data-lower-reveal>
          <span className="kicker">{home.mission.kicker}</span>
          <h2>{home.mission.headingLines.map((line, index) => <span key={line}>{line}{index < home.mission.headingLines.length - 1 && <br />}</span>)}</h2>
          <div className="manifestoTags">{home.mission.tags.map((tag) => <span key={tag}>* {tag}</span>)}</div>
        </div>
      </section>

      <EventGallery images={gallery} />

      <section className="newsletter" id="newsletter">
        <div data-lower-reveal><span className="kicker">{home.newsletter.kicker}</span><h2>{home.newsletter.titleLines.map((line, index) => <span key={line}>{line}{index < home.newsletter.titleLines.length - 1 && <br />}</span>)}</h2></div>
        <NewsletterForm />
      </section>

    </main>
  );
}
