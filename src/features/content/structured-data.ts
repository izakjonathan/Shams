import type { Artist, TicketTier } from "./models";
import { DENMARK_PATH, UK_PATH, ukEventAnchor, type DenmarkEvent, type UkEvent } from "./event-pages";
import { siteUrl } from "../../lib/site";

export const SITE_DESCRIPTION = "Shams for Humanity brings people together through music, art and solidarity in support of humanitarian initiatives.";

export function siteStructuredData() {
  const name = "Shams for Humanity";
  const organization = `${siteUrl}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": organization, name, url: siteUrl, description: SITE_DESCRIPTION },
      { "@type": "WebSite", name, url: siteUrl, publisher: { "@id": organization } },
    ],
  };
}

export function countryBreadcrumb(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name, item: `${siteUrl}${path}` },
    ],
  };
}

export function eventStructuredData(event: DenmarkEvent, artists: readonly Artist[], tickets: readonly TicketTier[], ticketUrl?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: event.name,
    description: event.tagline,
    startDate: event.isoStart,
    endDate: event.isoEnd,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: event.venue === "Venue revealed soon" ? event.city : event.venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: event.city,
        addressCountry: "DK",
      },
    },
    image: [`${siteUrl}/opengraph-image`],
    url: `${siteUrl}${DENMARK_PATH}`,
    performer: artists.map((artist) => ({
      "@type": "PerformingGroup",
      name: artist.name,
    })),
    offers: tickets.map((ticket) => ({
      "@type": "Offer",
      name: ticket.type,
      price: ticket.price,
      priceCurrency: ticket.currency,
      availability:
        ticket.availability === "available" && ticketUrl
          ? "https://schema.org/InStock"
          : ticket.availability === "sold-out"
            ? "https://schema.org/SoldOut"
            : "https://schema.org/PreOrder",
      url: ticketUrl ?? `${siteUrl}${DENMARK_PATH}#tickets`,
    })),
  };
}

export function ukEventStructuredData(events: readonly UkEvent[]) {
  return events.filter(event => event.status === "published" && event.startDate && event.city && event.venue).map(event => ({
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description: event.description || undefined,
    startDate: event.startDate,
    endDate: event.endDate || undefined,
    url: `${siteUrl}${UK_PATH}#${ukEventAnchor(event.id)}`,
    location: {
      "@type": "Place",
      name: event.venue,
      address: { "@type": "PostalAddress", addressLocality: event.city, addressCountry: "GB" },
    },
  }));
}
