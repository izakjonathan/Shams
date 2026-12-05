import { DENMARK_PATH, UK_PATH } from "../event-pages";
import type { NavigationItem } from "../models";

export const primaryNavigation = [
  { id: "nav-home", sortOrder: 1, status: "published", label: "Home", href: "/" },
  { id: "nav-denmark", sortOrder: 2, status: "published", label: "Events in Denmark", href: DENMARK_PATH },
  { id: "nav-uk", sortOrder: 3, status: "published", label: "Events in UK", href: UK_PATH },
] as const satisfies readonly NavigationItem[];

export const informationNavigation = [
  { id: "nav-privacy", sortOrder: 1, status: "published", label: "Privacy", href: "/privacy" },
  { id: "nav-terms", sortOrder: 2, status: "published", label: "Terms", href: "/terms" },
  { id: "nav-accessibility", sortOrder: 3, status: "published", label: "Accessibility", href: "/accessibility" },
  { id: "nav-contact", sortOrder: 4, status: "published", label: "Contact", href: "/contact" },
] as const satisfies readonly NavigationItem[];
