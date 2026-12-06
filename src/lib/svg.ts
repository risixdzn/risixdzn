import type { Theme } from "./theme";

/** Escape text for the XHTML inside the SVG's foreignObject. */
export const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Split text into one span per character, each fading in a little after the last.
 * Returns the markup and the time the last character starts.
 */
export const typeIn = (text: string, start: number, step: number) => {
    let t = start;
    const html = Array.from(text)
        .map((c) => {
            t += step;
            return `<span class="ch" style="--d:${t.toFixed(3)}s">${esc(c)}</span>`;
        })
        .join("");
    return { html, end: t };
};

/** Motion shared by every section. Each element sets its own start time with --d. */
const base = /*css*/ `
    *{margin:0;padding:0;box-sizing:border-box}
    .root{width:100%;height:100%;color:var(--fg);font-family:'Rethink Sans',-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
    @keyframes fi{from{opacity:0;transform:translateY(5px);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}
    .fi{animation:fi .55s cubic-bezier(.2,.7,.2,1) both;animation-delay:var(--d,0s)}
    .ch{white-space:pre;display:inline-block;animation:fi .45s cubic-bezier(.2,.7,.2,1) both;animation-delay:var(--d)}
    @keyframes rot{0%,82%{transform:rotate(0)}100%{transform:rotate(360deg)}}
    .arr{display:inline-block;color:var(--mu);animation:rot 5s cubic-bezier(.6,0,.2,1) infinite;animation-delay:var(--d,0s)}
    @keyframes shine{0%{background-position:100% 0}100%{background-position:-100% 0}}
    .shine{background:linear-gradient(100deg,var(--fg) 40%,var(--mu) 50%,var(--fg) 60%) 0 0/200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 7s linear infinite;animation-delay:var(--d,0s)}
    @keyframes blink{50%{opacity:.25}}
    .blink{animation:blink 1s steps(1) infinite}
    .rm{display:none}
    @media (prefers-reduced-motion: reduce){
        *{animation-duration:0s!important;animation-delay:0s!important;animation-iteration-count:1!important}
        .no-rm{display:none!important}.rm{display:inline!important}
    }
`;

interface SvgOptions {
    theme: Theme;
    height: number;
    font: string;
    css: string;
    html: string;
}

export const svg = ({ theme, height, font, css, html }: SvgOptions) => {
    const vars = `--fg:${theme.fg};--mu:${theme.mu};--bg:${theme.bg};--bd:${theme.bd};--track:${theme.track};--clip:${theme.clip};--clip-fg:${theme.clipFg}`;
    return /*html*/ `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="${height}" fill="none">
    <foreignObject width="100%" height="100%">
        <div xmlns="http://www.w3.org/1999/xhtml" class="root" style="${vars}">
            <style>${font}${base}${css}</style>
            ${html}
        </div>
    </foreignObject>
</svg>`;
};

/** Current date and time in São Paulo, where the README "lives". */
export const saoPaulo = (date = new Date()) => {
    const parts = Object.fromEntries(
        new Intl.DateTimeFormat("en-US", {
            timeZone: "America/Sao_Paulo",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: "h23",
        })
            .formatToParts(date)
            .map((p) => [p.type, p.value])
    );
    return {
        year: Number(parts.year),
        month: Number(parts.month), // 1–12
        day: parts.day,
        hour: parts.hour,
        minute: parts.minute,
    };
};
