export const HOME_FIELDS = {
  hero: { label: "Hero", fields: { edition: "Denmark edition", descriptor: "Description", eyebrow: "Small heading", titleLines: "Title lines", primaryAction: "Denmark ticket button text", secondaryAction: "Denmark event information link text", footerLineOne: "Denmark bottom text, first line", footerLineTwo: "Bottom text, second line" } },
  about: { label: "About", fields: { heading: "Heading", lead: "Introduction", body: "Text" } },
  mission: { label: "Mission", fields: { kicker: "Small heading", headingLines: "Heading lines", tags: "Keywords" } },
  lineup: { label: "Denmark artists section", fields: { title: "Heading", description: "Introduction", note: "Footnote" } },
  programme: { label: "Denmark programme section", fields: { title: "Heading", description: "Introduction" } },
  faq: { label: "Denmark FAQ section", fields: { title: "Heading" } },
  newsletter: { label: "Newsletter", fields: { kicker: "Small heading", titleLines: "Heading lines" } },
} as const;
export const HOME_ARRAY_FIELDS = new Set(["titleLines", "headingLines", "tags"]);
