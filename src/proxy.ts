import { NextResponse, type NextRequest } from "next/server";
import englishPaths from "@/lib/plusplatform-english-paths.json";

const site = "https://plusplatform.com.tr";
const legacyPaths = new Set(englishPaths);

export function proxy(request: NextRequest) {
    const host = (request.headers.get("host") ?? "").toLowerCase().replace(/^www\./, "").split(":")[0];
    if (host !== "plusplatform.com.tr") return NextResponse.next();

    const path = request.nextUrl.pathname.replace(/\/$/, "");
    const requestHeaders = new Headers(request.headers);
    requestHeaders.delete("x-plusplatform-english-path");

    if (!legacyPaths.has(path)) return NextResponse.next({ request: { headers: requestHeaders } });

    const english = `/en${path}`;
    requestHeaders.set("x-plusplatform-english-path", english);
    const response = NextResponse.next({ request: { headers: requestHeaders } });
    response.headers.append("Link", `<${site}${path}>; rel="alternate"; hreflang="tr", <${site}${english}>; rel="alternate"; hreflang="en"`);
    return response;
}

export const config = {
    matcher: [
        {
            source: "/((?!_next/|api/|.*\\.).*)",
            has: [{ type: "header", key: "host", value: "(?:www\\.)?plusplatform\\.com\\.tr(?::[0-9]+)?" }],
        },
    ],
};
