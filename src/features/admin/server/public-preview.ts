import { DENMARK_PATH, DENMARK_PAGE_ID, UK_PATH, UK_EVENT_ID, ukEventAnchor } from "../../content/event-pages";
import type { AdminRecord } from "../types";

export function publicPreviewPath(record: AdminRecord): string {
  if (record.type === "artist" && record.slug) return `/artists/${record.slug}`;
  if (record.type === "programme") return `${DENMARK_PATH}#programme`;
  if (record.type === "ticket") return `${DENMARK_PATH}#tickets`;
  if (record.type === "faq") return `${DENMARK_PATH}#faq`;
  if (record.type === "gallery") return "/#gallery";
  if (record.id === DENMARK_PAGE_ID) return DENMARK_PATH;
  if (UK_EVENT_ID.test(record.id)) return `${UK_PATH}#${ukEventAnchor(record.id)}`;
  if ("routes" in record.data) return "/contact";
  if (record.slug) return `/${record.slug}`;
  return "/";
}
