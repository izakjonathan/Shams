import type { Metadata } from "next";
import { UK_PATH } from "../../../features/content/event-pages";
import { UkEventsPage } from "../../../features/site/components/UkEventsPage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const title = "Events in UK";
const description = "Find upcoming and previous Shams for Humanity events in the UK.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: UK_PATH },
  openGraph: { title, description, url: UK_PATH },
  twitter: { title, description },
};

export default UkEventsPage;
