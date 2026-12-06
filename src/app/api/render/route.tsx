import { NextRequest, NextResponse } from "next/server";
import { fontFaces } from "@/lib/font";
import { sections } from "@/lib/sections";
import { svg } from "@/lib/svg";
import { parseTheme, themes } from "@/lib/theme";

// The clock and the timeline's "now" change, so never prerender this.
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
    const name = request.nextUrl.searchParams.get("section");
    const theme = themes[parseTheme(request.nextUrl.searchParams.get("theme"))];

    if (!name) return NextResponse.json("No section specified", { status: 400 });
    const build = sections[name];
    if (!build) return NextResponse.json("Invalid section specified", { status: 400 });

    const section = build();
    const font = await fontFaces(section.fonts);

    return new Response(svg({ theme, font, ...section }), {
        headers: {
            "content-type": "image/svg+xml",
            "cache-control": "no-store, no-cache, must-revalidate, proxy-revalidate",
            pragma: "no-cache",
            expires: "0",
        },
    });
}
