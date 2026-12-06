import { LINKS } from "./sections";

/**
 * The README markup. GitHub floats each `align="left"` image, so separate images
 * sit side by side; a zero-height full-width image forces the next row.
 * README.md holds this same markup with base = https://readme.ricardo.gg
 */
export const readme = (base: string) => {
    const src = (section: string, theme: "light" | "dark") => `${base}/api/render?section=${section}&amp;theme=${theme}`;
    const picture = (section: string, width: string, height: number, alt: string) => `<picture>
    <source media="(prefers-color-scheme: dark)" srcset="${src(section, "dark")}">
    <img src="${src(section, "light")}" width="${width}" height="${height}" align="left" alt="${alt}">
  </picture>`;
    const br = `<img src="data:null;," width="100%" height="0" align="left" alt="">`;

    const links = (Object.keys(LINKS) as (keyof typeof LINKS)[])
        .map((key) => `<a href="${LINKS[key].href}">\n  ${picture(`link-${key}`, "110", 38, LINKS[key].label)}\n</a>`)
        .join("\n");

    return [
        picture("top", "100%", 20, "Ricardo Amorim, readme.md"),
        links,
        br,
        picture("hero", "100%", 164, "Hey! I'm Ricardo, a brazilian software engineer making the web, better. São Paulo, Brazil."),
        br,
        picture(
            "timeline",
            "100%",
            220,
            "Career timeline: video editor 2020–2022, self-taught web development since 2023, Computer Science at FAM since 2024, intern at ClassSolutions in 2025, software engineer at EtherCity since August 2025."
        ),
    ].join("\n");
};
