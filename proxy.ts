import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const APP_SLUGS = new Set(["fit60", "nanhufx", "qr-maker", "runlit", "nanhunights"]);

const SEO_SLUGS = new Set([
  "native-ios-apps",
  "swiftui-apps",
  "cloudkit-apps",
  "storekit-apps",
  "apple-wallet-apps",
  "ios-apps-for-sale",
  "buy-ios-app",
  "ios-source-code",
  "acquire-ios-app",
  "swift-development",
  "healthkit-apps",
  "widgetkit-apps",
  "watchos-apps",
  "speech-recognition-apps",
  "qr-code-apps",
  "ios-app-templates",
  "buy-production-ready-apps",
  "ios-developer-portfolio",
  "micro-saas-apps",
  "avfoundation-apps",
]);

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const hostname = request.headers.get("x-forwarded-host") || request.headers.get("host") || "";
  const currentHost = hostname.replace(/:\d+$/, "").toLowerCase();
  const pathname = url.pathname;

  // 0. Preview Subdomain (preview.nanhuinteractive.dev or local testing preview.localhost)
  const isPreviewSubdomain =
    currentHost === "preview.nanhuinteractive.dev" ||
    currentHost === "preview.localhost" ||
    currentHost.startsWith("preview.");

  const lowerPath = pathname.toLowerCase();
  if (lowerPath === "/midnight-spoke" || lowerPath.startsWith("/midnight-spoke/")) {
    const rest = pathname.slice("/Midnight-Spoke".length);
    url.pathname = `/preview/Midnight-Spoke${rest}`;
    return NextResponse.rewrite(url);
  }
  if (lowerPath === "/preview/midnight-spoke" || lowerPath.startsWith("/preview/midnight-spoke/")) {
    const rest = pathname.slice("/preview/Midnight-Spoke".length);
    url.pathname = `/preview/Midnight-Spoke${rest}`;
    return NextResponse.rewrite(url);
  }

  if (isPreviewSubdomain) {
    // Serve only this client’s exported pages. Files with extensions bypass the proxy.
    if (lowerPath === "/preview/latasteboutique") {
      url.pathname = "/latasteboutique";
      return NextResponse.redirect(url);
    }
    if (/^\/latasteboutique(?:\/collections(?:\/[a-z0-9-]+)?)?$/i.test(pathname)) {
      url.pathname = lowerPath === "/latasteboutique" ? "/latasteboutique/index.html" : lowerPath + ".html";
      const response = NextResponse.rewrite(url);
      response.headers.set("X-Robots-Tag", "noindex, nofollow");
      return response;
    }
    if (pathname === "/" || pathname === "") {
      url.pathname = "/preview";
      return NextResponse.rewrite(url);
    }
    if (!pathname.startsWith("/preview")) {
      url.pathname = `/preview${pathname}`;
      return NextResponse.rewrite(url);
    }
    return NextResponse.rewrite(url);
  }

  // 1. Portal Subdomain (portal.nanhuinteractive.dev or local testing portal.localhost)
  const isPortalSubdomain =
    currentHost === "portal.nanhuinteractive.dev" ||
    currentHost === "portal.localhost" ||
    currentHost.startsWith("portal.");

  if (isPortalSubdomain) {
    if (pathname.startsWith("/portal")) {
      return NextResponse.rewrite(url);
    }
    url.pathname = `/portal${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(url);
  }

  // 2. Apps Subdomain (apps.nanhuinteractive.dev or local testing apps.localhost)
  const isAppsSubdomain =
    currentHost === "apps.nanhuinteractive.dev" ||
    currentHost === "apps.localhost" ||
    currentHost.startsWith("apps.");

  if (isAppsSubdomain) {
    if (pathname === "/robots.txt" || pathname === "/llms.txt") {
      url.pathname = "/apps-site" + pathname;
      return NextResponse.rewrite(url);
    }

    // Apps sitemap
    if (pathname === "/sitemap.xml") {
      url.pathname = "/api/apps-sitemap";
      return NextResponse.rewrite(url);
    }

    // Direct / -> Nanhu Apps software studio homepage
    if (pathname === "/" || pathname === "") {
      url.pathname = "/apps-site";
      return NextResponse.rewrite(url);
    }

    // Direct /showcase -> 3D CoverFlow showcase
    if (pathname === "/showcase" || pathname === "/showcase/") {
      url.pathname = "/apps-site/showcase";
      return NextResponse.rewrite(url);
    }

    // Direct /acquisitions -> Acquisitions hub
    if (pathname === "/acquisitions" || pathname === "/acquisitions/") {
      url.pathname = "/apps-site/acquisitions";
      return NextResponse.rewrite(url);
    }

    // Direct /acquisitions/presentation -> Dark Keynote
    if (pathname === "/acquisitions/presentation" || pathname === "/acquisitions/presentation/") {
      url.pathname = "/apps-site/acquisitions/presentation";
      return NextResponse.rewrite(url);
    }

    // Direct /acquisitions/presentation-v2 -> Light Keynote
    if (pathname === "/acquisitions/presentation-v2" || pathname === "/acquisitions/presentation-v2/") {
      url.pathname = "/apps-site/acquisitions/presentation-v2";
      return NextResponse.rewrite(url);
    }

    // Handle legacy /apps/:slug bookmarks on apps subdomain
    if (pathname.startsWith("/apps/")) {
      const sub = pathname.replace(/^\/apps\//, "");
      url.pathname = `/${sub}`;
      return NextResponse.redirect(url, 308);
    }
    if (pathname === "/apps") {
      url.pathname = "/";
      return NextResponse.redirect(url, 308);
    }

    const segments = pathname.split("/").filter(Boolean);
    const firstSegment = segments[0] || "";

    // App product detail pages (/fit60, /qr-maker, /nanhufx, /runlit)
    if (APP_SLUGS.has(firstSegment)) {
      if (segments.length === 1) {
        url.pathname = `/apps-site/app/${firstSegment}`;
        return NextResponse.rewrite(url);
      }
      if (segments.length === 2 && (segments[1] === "privacy" || segments[1] === "support")) {
        url.pathname = `/apps-site/app/${firstSegment}/${segments[1]}`;
        return NextResponse.rewrite(url);
      }
    }

    // Programmatic SEO landing pages
    if (SEO_SLUGS.has(firstSegment)) {
      url.pathname = `/apps-site/seo/${firstSegment}`;
      return NextResponse.rewrite(url);
    }

    if (pathname.startsWith("/apps-site")) {
      return NextResponse.rewrite(url);
    }

    return NextResponse.next();
  }

  // Keep all source routes reviewable on localhost and staging domains.
  if (currentHost !== "nanhuinteractive.dev" && currentHost !== "www.nanhuinteractive.dev") return NextResponse.next();

  // 3. Main Domain (nanhuinteractive.dev) -> Agency Website
  const APPS_BASE = "https://apps.nanhuinteractive.dev";

  // Redirect legacy app routes on main domain to apps subdomain
  if (pathname === "/apps" || pathname === "/apps/" || pathname === "/apps-studio" || pathname === "/apps-studio/") {
    return NextResponse.redirect(new URL("/", APPS_BASE), 308);
  }

  if (pathname === "/app" || pathname === "/app/") {
    return NextResponse.redirect(new URL("/showcase", APPS_BASE), 308);
  }

  if (pathname === "/acquire" || pathname === "/acquire/") {
    return NextResponse.redirect(new URL("/acquisitions", APPS_BASE), 308);
  }

  if (pathname === "/presentation" || pathname === "/presentation/") {
    return NextResponse.redirect(new URL("/acquisitions/presentation", APPS_BASE), 308);
  }

  if (pathname === "/presentation2" || pathname === "/presentation2/") {
    return NextResponse.redirect(new URL("/acquisitions/presentation-v2", APPS_BASE), 308);
  }

  if (pathname.startsWith("/apps/")) {
    const slugPart = pathname.replace(/^\/apps\//, "");
    return NextResponse.redirect(new URL(`/${slugPart}`, APPS_BASE), 308);
  }

  const mainFirstSegment = pathname.split("/").filter(Boolean)[0] || "";
  if (SEO_SLUGS.has(mainFirstSegment)) {
    return NextResponse.redirect(new URL(`/${mainFirstSegment}`, APPS_BASE), 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|llms.txt|.*\\..*).*)",
    "/sitemap.xml",
    "/robots.txt",
    "/llms.txt",
  ],
};
