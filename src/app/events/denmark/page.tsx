import type { Metadata } from "next";
import { DENMARK_PATH } from "../../../features/content/event-pages";
import { publicContentRepository } from "../../../features/content/server";
import { DenmarkPage } from "../../../features/site/components/DenmarkPage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const event = await publicContentRepository.getDenmarkEvent();
  const title = "Events in Denmark";
  const description = `${event.tagline} Explore the artists, programme, venue and tickets for Shams for Humanity in ${event.city}.`;

  return {
    title,
    description,
    alternates: { canonical: DENMARK_PATH },
    openGraph: { title, description, url: DENMARK_PATH },
    twitter: { title, description },
  };
}

export default DenmarkPage;
