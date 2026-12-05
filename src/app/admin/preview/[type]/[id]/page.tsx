import { notFound, redirect } from "next/navigation";
import { requireAdmin } from "../../../../../features/admin/server/auth";
import { getAdminRecord, type AdminContentType } from "../../../../../features/admin/server/content-admin";

import { publicPreviewPath } from "../../../../../features/admin/server/public-preview";

const TYPES = new Set<AdminContentType>(["artist", "gallery", "programme", "ticket", "faq", "page"]);

export default async function AdminRecordPreview({ params }: { params: Promise<{ type: string; id: string }> }) {
  await requireAdmin();
  const { type: rawType, id } = await params;
  const type = rawType as AdminContentType;
  if (!TYPES.has(type)) notFound();
  const record = await getAdminRecord(type, id);
  if (!record) notFound();
  const path = publicPreviewPath(record);
  redirect(`/api/preview?path=${encodeURIComponent(path)}`);
}
