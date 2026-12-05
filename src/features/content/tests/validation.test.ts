import { validateContentBudget } from "../admin-validation";
import { MEDIA_PLACEHOLDER, publicImageOrBaseline } from "../media-path";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { normalizeAdminRecordData, validateAdminRecord, validateStoredAdminRecord, type AdminRecordMetadata } from "../admin-validation";
const records = JSON.parse(readFileSync("scripts/db-seed-data.json", "utf8")).records as (AdminRecordMetadata & { data: Record<string, unknown> })[];
test("every canonical record passes strict validation", () => {
  for (const record of records) assert.doesNotThrow(() => validateAdminRecord(record.data, record), record.id);
});
test("column metadata repairs missing JSON metadata without losing editorial fields", () => {
  const record = records.find((r) => r.type === "faq")!;
  const normalized = normalizeAdminRecordData({ question: "Edited question", answer: "Edited answer" }, record);
  assert.equal(normalized.id, record.id);
  assert.equal(normalized.question, "Edited question");
  assert.doesNotThrow(() => validateAdminRecord(normalized, record));
});
test("unsafe artist links, invalid media and fractional sort order are rejected", () => {
  const artist = records.find((r) => r.type === "artist")!;
  for (const href of ["javascript:alert(1)", "data:text/html,x", "http://evil.test", "https://user:pass@example.test"]) assert.throws(() => validateAdminRecord({ ...artist.data, links: [{ label: "Link", href }] }, artist));
  for (const image of ["", "//evil.test/a.png", "/images/../a.png", "https://evil.test/a.png", { src: null }]) assert.throws(() => validateAdminRecord({ ...artist.data, image }, artist));
  assert.throws(() => validateAdminRecord({ ...artist.data, sortOrder: 1.5 }, { ...artist, sortOrder: 1.5 }));
});
test("nested page states and duplicate IDs are rejected", () => {
  const page = records.find((r) => r.type === "page" && Array.isArray(r.data.sections))!;
  const sections = page.data.sections as Record<string, unknown>[];
  assert.throws(() => validateAdminRecord({ ...page.data, sections: [{ ...sections[0], status: "invalid" }] }, page));
  assert.throws(() => validateAdminRecord({ ...page.data, sections: [sections[0], sections[0]] }, page));
});

test("legacy public media uses the same record baseline without changing stored data", () => {
  const artist = records.find((r) => r.type === "artist")!;
  for (const image of ["https://legacy.example/image.jpg", "/public/images/artists/old.webp", "", null, { src: "/old/asset.jpg" }]) {
    const original = { ...artist.data, image, name: "Keep editorial name" };
    const rendered = { ...original, image: publicImageOrBaseline(image, artist.data.image) };
    assert.equal(rendered.name, "Keep editorial name");
    assert.equal(original.image, image);
    assert.doesNotThrow(() => validateAdminRecord(rendered, artist));
    assert.throws(() => validateAdminRecord(original, artist));
  }
  const current = "/images/artists/artist-03.webp";
  assert.equal(publicImageOrBaseline(current, artist.data.image), current);
  const staticAsset = { src: "/_next/static/media/artist.a1b2.webp", width: 800, height: 800 };
  assert.equal(publicImageOrBaseline(staticAsset, artist.data.image), staticAsset);
  assert.equal(publicImageOrBaseline("https://bad.example/a.jpg", undefined), MEDIA_PLACEHOLDER);
  assert.equal(publicImageOrBaseline(null, { src: "https://bad.example/a.jpg" }), MEDIA_PLACEHOLDER);
  const custom = { ...artist, id: "custom-artist", slug: "custom-artist" };
  assert.doesNotThrow(() => validateAdminRecord({ ...artist.data, id: custom.id, slug: custom.slug, image: publicImageOrBaseline(null, undefined) }, custom));
});


test("homepage copy validates every nested field and cannot gain a public slug", () => {
  const home = records.find(record => record.id === "page-home")!;
  assert.ok(home);
  assert.doesNotThrow(() => validateAdminRecord(home.data, home));
  assert.throws(() => validateAdminRecord({ ...home.data, hero: { ...(home.data.hero as object), titleLines: [] } }, home));
  assert.throws(() => validateAdminRecord({ ...home.data, mission: { ...(home.data.mission as object), tags: [42] } }, home));
  assert.throws(() => validateAdminRecord(home.data, { ...home, slug: "home" }));
});

test("write budget refuses oversized content and excessive nesting without changing read rules", () => {
  assert.doesNotThrow(() => validateContentBudget({ nested: ["normal"] }));
  assert.throws(() => validateContentBudget({ bio: "x".repeat(20001) }), /20,000/);
  assert.throws(() => validateContentBudget({ items: Array(501).fill("x") }), /500 entries/);
  let deep: unknown = "leaf";
  for (let i = 0; i < 18; i++) deep = { child: deep };
  assert.throws(() => validateContentBudget(deep), /complex/);
});


test("published legacy records exceeding new write budgets still render with shape checks", () => {
  const artist = records.find((record) => record.type === "artist")!;
  const legacy = { ...artist.data, ...Object.fromEntries(Array.from({ length: 251 }, (_, index) => [`legacyField${index}`, `existing-${index}`])) };
  assert.throws(() => validateAdminRecord(legacy, artist), /250 fields/);
  assert.doesNotThrow(() => validateStoredAdminRecord(legacy, artist));
  assert.throws(() => validateStoredAdminRecord({ ...legacy, name: "" }, artist), /artist.name/);
  assert.throws(() => validateStoredAdminRecord({ ...legacy, image: "https://untrusted.example/img.jpg" }, artist), /approved local or Vercel Blob image path/);
});


test("only approved Vercel Blob image URLs are accepted", () => {
  const approved = "https://abc123.public.blob.vercel-storage.com/shams/123e4567-e89b-12d3-a456-426614174000-rand123.webp";
  assert.equal(publicImageOrBaseline(approved, undefined), approved);
  for (const rejected of [
    "https://evil.example/shams/123e4567-e89b-12d3-a456-426614174000.webp",
    "https://abc123.public.blob.vercel-storage.com/other/file.webp",
    "https://abc123.public.blob.vercel-storage.com/shams/123e4567-e89b-12d3-a456-426614174000.webp?download=1",
  ]) assert.equal(publicImageOrBaseline(rejected, undefined), MEDIA_PLACEHOLDER);
});

test("UK publication requires a real date and safe ticket URL", () => {
  const id = "page-uk-event-fe34c6d9-280b-4830-849b-f7a1320365e7";
  const metadata = { id, type: "page", slug: null, status: "published", sortOrder: 0 } as const;
  const event = {
    id, status: metadata.status, name: "Test event", startDate: "2028-02-29", endDate: "",
    description: "", city: "", venue: "", artists: "", programme: "", practical: "", ticketUrl: "",
  };
  assert.doesNotThrow(() => validateAdminRecord(event, metadata));
  assert.throws(() => validateAdminRecord({ ...event, startDate: "" }, metadata), /before publishing/);
  assert.throws(() => validateAdminRecord({ ...event, startDate: "2027-02-29" }, metadata), /valid event dates/);
  assert.throws(() => validateAdminRecord({ ...event, endDate: "2028-02-28" }, metadata), /after the first day/);
  assert.throws(() => validateAdminRecord({ ...event, ticketUrl: "https://user:pass@example.com/" }, metadata), /valid HTTPS/);
  assert.doesNotThrow(() => validateAdminRecord({ ...event, status: "draft", startDate: "" }, { ...metadata, status: "draft" }));
});
