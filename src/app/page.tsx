import type { Metadata } from "next";
import { SITE_DESCRIPTION } from "../features/content/structured-data";
import { HomePage } from "../features/site/components/HomePage";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", title: "Shams for Humanity", description: SITE_DESCRIPTION, siteName: "Shams for Humanity" },
};

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export default HomePage;
