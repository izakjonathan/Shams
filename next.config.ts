import type { NextConfig } from "next";
import { safeExternalUrl } from "./src/lib/site";

// The newsletter form posts directly to an external provider, so its origin
// (only) needs a form-action allowance. Ticket links are plain <a> tags, not
// form submissions, so they aren't affected by CSP form-action.
function externalFormOrigin(): string | null {
  const action = safeExternalUrl(process.env.NEXT_PUBLIC_NEWSLETTER_FORM_ACTION);
  return action ? new URL(action).origin : null;
}

function contentSecurityPolicy(upgradeInsecureRequests: boolean): string {
  const formActionOrigins = ["'self'", externalFormOrigin()].filter(Boolean).join(" ");

  return [
    "default-src 'self'",
    // 'unsafe-inline' is currently required by the pre-hydration splash gate,
    // framework-emitted inline styles, JSON-LD data blocks, and the few
    // component-level style attributes. No user-supplied HTML is rendered.
    // on this site. (A per-request nonce would remove this, but it would
    // also force every page into dynamic rendering, which is the wrong
    // trade-off for what is otherwise a fully static festival site.)
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https://*.public.blob.vercel-storage.com",
    "font-src 'self'",
    "connect-src 'self' https://*.public.blob.vercel-storage.com https://blob.vercel-storage.com",
    `form-action ${formActionOrigins}`,
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
    ...(upgradeInsecureRequests ? ["upgrade-insecure-requests"] : []),
  ].join("; ");
}

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { qualities: [75, 90], remotePatterns: [{ protocol: "https", hostname: "**.public.blob.vercel-storage.com", pathname: "/shams/**" }] },
  serverExternalPackages: ["postgres"],
  async headers() {
    // WebKit upgrades loopback asset requests to HTTPS even when the local server uses HTTP.
    const localHost = { type: "host", value: "(?:localhost|127\\.0\\.0\\.1)" } as const;
    const csp = (upgrade: boolean) => [{ key: "Content-Security-Policy", value: contentSecurityPolicy(upgrade) }];
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/:path*", has: [localHost], headers: csp(false) },
      { source: "/:path*", missing: [localHost], headers: csp(process.env.NODE_ENV === "production") },
    ];
  },
};

export default nextConfig;
