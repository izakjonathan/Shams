import { DENMARK_PAGE_ID, UK_EVENT_ID } from "../../content/event-pages";
import type { AdminContentType } from "./content-admin";

export function adminRouteForType(type: AdminContentType): string {
  if (type === "artist") return "artists";
  if (type === "gallery") return "gallery";
  if (type === "faq") return "faqs";
  if (type === "page") return "pages";
  return type;
}

export function simpleSectionId(type: AdminContentType, id: string) {
  if (type === "page") {
    if (id === "page-home") return "section-home";
    if (id === DENMARK_PAGE_ID) return "section-denmark";
    if (UK_EVENT_ID.test(id)) return "section-uk";
  }
  return `section-${type}`;
}
