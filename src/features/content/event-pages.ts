import type { ContentStatus, EventContent } from "./models";
import { event } from "./data/event";

export const DENMARK_PATH = "/events/denmark";
export const UK_PATH = "/events/uk";
export const DENMARK_PAGE_ID = "page-events-denmark";
export const UK_EVENT_ID = /^page-uk-event-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

export const DENMARK_FIELDS = {
  name: "Event name",
  tagline: "Event description",
  city: "City",
  date: "Display date",
  timeRange: "Display times",
  isoStart: "Start (ISO 8601 with offset)",
  isoEnd: "End (ISO 8601 with offset)",
  venue: "Venue",
  travel: "Travel information",
  experience: "What to expect",
  access: "Access information",
  ticketUrl: "Ticket booking URL",
} as const;

export const UK_FIELDS = {
  name: "Event name",
  startDate: "First day",
  endDate: "Last day (for multi-day events)",
  description: "Event description",
  city: "City",
  venue: "Venue",
  artists: "Artists",
  programme: "Programme",
  practical: "Practical information and FAQs",
  ticketUrl: "Ticket booking URL",
} as const;

export type DenmarkEvent = EventContent & Record<keyof typeof DENMARK_FIELDS, string>;

export const denmarkEvent: DenmarkEvent = {
  ...event,
  id: DENMARK_PAGE_ID,
  status: "published",
  venue: "Venue revealed soon",
  travel: "Easy public transport",
  experience: "2 stages\nFood & drinks\nArt installations",
  access: "18+ event\nStep-free routes\nQuiet space available",
  ticketUrl: "",
};

export type UkEvent = { id: string; status: ContentStatus } & Record<keyof typeof UK_FIELDS, string>;

export function isEventPage(id: string) {
  return id === DENMARK_PAGE_ID || UK_EVENT_ID.test(id);
}

export function ukEventAnchor(id: string) {
  return id.replace(/^page-uk-/, "uk-");
}

export function isCalendarDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function groupUkEvents(events: readonly UkEvent[], now = new Date()) {
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/London" }).format(now);
  const upcoming: UkEvent[] = [];
  const previous: UkEvent[] = [];
  for (const event of events) {
    const lastDay = event.endDate || event.startDate;
    if (lastDay && lastDay < today) previous.push(event);
    else upcoming.push(event);
  }
  upcoming.sort((a, b) => (a.startDate || "9999").localeCompare(b.startDate || "9999"));
  previous.sort((a, b) => (b.endDate || b.startDate).localeCompare(a.endDate || a.startDate));
  return { upcoming, previous };
}
