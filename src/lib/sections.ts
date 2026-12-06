import { logo } from "../../public/Logo";
import { MapPin } from "../../public/MapPin";
import type { FontStyle } from "./font";
import { esc, saoPaulo, typeIn } from "./svg";

export interface Section {
    /** Image height in px. The README's <img height> must match. */
    height: number;
    fonts: FontStyle[];
    css: string;
    html: string;
}

/* ------------------------------------------------------------------ top bar */

const top = (): Section => {
    const now = saoPaulo();
    return {
        height: 20,
        fonts: ["0,500", "0,600"],
        css: /*css*/ `
            .bar{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:center;height:20px;font-size:13px;font-weight:600;--d:.15s}
            .name{display:flex;align-items:center;gap:8px}
            .mid{text-align:center;white-space:nowrap}
            .mid .label{color:var(--mu);font-weight:500}
            .end{text-align:right;color:var(--mu);font-weight:500}
            @media (max-width:520px){.bar{grid-template-columns:repeat(2,minmax(0,1fr))}.mid{text-align:right}.end{display:none}}
        `,
        html: /*html*/ `
            <div class="bar fi">
                <div class="name">${logo({ fill: "currentColor", width: "18", height: "15" })}<span>Ricardo Amorim</span></div>
                <div class="mid"><span class="shine" style="--d:.8s">São Paulo · ${now.hour}<span class="blink">:</span>${now.minute}</span> <span class="label">local</span></div>
                <div class="end">readme.md</div>
            </div>`,
    };
};

/* -------------------------------------------------------------------- links */

export const LINKS = {
    portfolio: { label: "Portfolio", href: "https://ricardo.gg" },
    linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/ricardodotgg/" },
    talk: { label: "Let's talk", href: "https://cal.com/ricardogg/let-s-talk" },
} as const;

/** Each link is its own image so GitHub can wrap it in its own <a>. 18px of the height is the gap above it. */
const link = (key: keyof typeof LINKS, i: number): Section => ({
    height: 38,
    fonts: ["0,500"],
    css: /*css*/ `
        .link{position:absolute;bottom:0;left:0;display:flex;gap:6px;align-items:center;height:20px;font-size:14px;font-weight:500;white-space:nowrap}
    `,
    html: /*html*/ `
        <div class="link fi" style="--d:${(0.25 + i * 0.08).toFixed(2)}s">
            <span class="shine" style="--d:${1 + i * 1.3}s">${esc(LINKS[key].label)}</span>
            <span class="arr" style="--d:${(i * 1.7).toFixed(1)}s">↗</span>
        </div>`,
});

/* --------------------------------------------------------------------- hero */

const hero = (): Section => {
    const intro = typeIn("Hey! I'm Ricardo, a brazilian", 0.55, 0.01);
    const role = typeIn("software engineer", intro.end, 0.01);
    const tag = typeIn("making the web, ", role.end, 0.006);
    const better = typeIn("better.", tag.end, 0.006);
    // the black box waits until every letter of the role has faded in
    const wipe = intro.end + 17 * 0.01 + 0.4;

    return {
        height: 164,
        fonts: ["0,400", "0,500", "0,600", "1,500"],
        css: /*css*/ `
            .hero{display:flex;align-items:center;gap:24px;height:100%;padding-top:44px}
            @keyframes pop{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none}}
            @keyframes mark{from{opacity:0;transform:translateY(-6px);clip-path:inset(0 0 100% 0)}to{opacity:1;transform:none;clip-path:inset(0 0 0 0)}}
            .tile{flex:none;width:96px;height:96px;border-radius:18px;background:var(--fg);color:var(--bg);display:flex;align-items:center;justify-content:center;animation:pop .5s cubic-bezier(.16,1,.3,1) .4s both}
            .tile svg{animation:mark .6s cubic-bezier(.16,1,.3,1) .6s both}
            .text{flex:1;min-width:0}
            h1{font-size:28px;line-height:1.25;font-weight:400;letter-spacing:-.03em;isolation:isolate}
            @keyframes wipe{0%{transform:scaleX(0);opacity:0}1%{opacity:1}100%{transform:scaleX(1);opacity:1}}
            @keyframes ink{from{color:var(--fg)}to{color:var(--bg)}}
            .hl{position:relative;display:inline-block;padding:0 6px;margin:0 2px;font-weight:600;animation:ink .18s ${(wipe + 0.15).toFixed(2)}s both}
            .hlbg{position:absolute;inset:2px 0 0;background:var(--fg);border-radius:4px;transform-origin:left;z-index:-1;animation:wipe .35s cubic-bezier(.7,0,.2,1) ${wipe.toFixed(2)}s both}
            .tag{margin-top:4px;font-size:20px;line-height:1.3;letter-spacing:-.02em;color:var(--mu)}
            .tag em{color:var(--fg);font-weight:500;text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:4px}
            .meta{margin-top:14px;display:flex;align-items:center;gap:6px;font-size:14px;color:var(--mu);--d:1.05s}
            .flag{border-radius:2px;margin-left:2px}
            @media (max-width:760px){.hero{gap:16px}.tile{width:72px;height:72px;border-radius:14px}.tile svg{width:34px;height:28px}h1{font-size:22px}.tag{font-size:16px}}
            @media (max-width:520px){.tile{display:none}h1{font-size:19px}.tag{font-size:14px}.meta{margin-top:8px;font-size:12px}}
        `,
        html: /*html*/ `
            <div class="hero">
                <div class="tile">${logo({ fill: "currentColor", width: "44", height: "36" })}</div>
                <div class="text">
                    <h1>${intro.html}<span class="hl"><span class="hlbg"></span>${role.html}</span></h1>
                    <p class="tag">${tag.html}<em>${better.html}</em></p>
                    <div class="meta fi">
                        ${MapPin({ stroke: "currentColor", width: 15, height: 15 })}
                        <span>São Paulo, Brazil</span>
                        <svg class="flag" width="14" height="10" viewBox="0 0 14 10"><rect width="14" height="10" fill="#009c3b"/><path d="M7 1.2 12.6 5 7 8.8 1.4 5Z" fill="#ffdf00"/><circle cx="7" cy="5" r="2.1" fill="#002776"/><path d="M4.95 4.6a4.2 4.2 0 0 1 4.1 1" stroke="#fff" stroke-width=".5" fill="none"/></svg>
                    </div>
                </div>
            </div>`,
    };
};

/* ----------------------------------------------------------------- timeline */

// Months counted from Jan 2020. The ruler ends in Jun 2027.
const RANGE = 90;
const PLAYHEAD_START = 1.3;
const PLAYHEAD_DURATION = 2.4;
// Desktop width of the clip area, used to decide whether a label fits inside its clip.
const TRACK_PX = 738;

const ROTATING = ["@EtherCity", "anti-piracy", "IP protection"];

const timeline = (): Section => {
    const now = saoPaulo();
    const NOW = Math.min(RANGE, (now.year - 2020) * 12 + (now.month - 1));
    const pct = (m: number) => `${((m / RANGE) * 100).toFixed(2)}%`;

    // the clips are revealed by the playhead as it passes them
    const clip = (
        start: number,
        endMonth: number,
        label: string,
        kind: "strong" | "soft" | "future" | "live"
    ) => {
        const future = kind === "future";
        const end = future ? endMonth : Math.min(endMonth, NOW);
        const delay = future ? PLAYHEAD_START + PLAYHEAD_DURATION : PLAYHEAD_START + (start / NOW) * PLAYHEAD_DURATION;
        const duration = future ? 0.4 : Math.max(0.05, ((end - start) / NOW) * PLAYHEAD_DURATION);
        const width = ((end - start) / RANGE) * TRACK_PX - 2;
        const fits = label.length * 7.2 + 18 <= width;
        const pos = `left:${pct(start)};width:calc(${pct(end - start)} - 2px);--d:${delay.toFixed(2)}s;--t:${duration.toFixed(2)}s`;

        let inner = fits ? `<span class="txt">${esc(label)}</span>` : "";
        if (kind === "live") inner = live();
        if (future && !fits) inner = "";

        const outside =
            !fits && !future && kind !== "live"
                ? `<span class="out fi" style="right:calc(100% - ${pct(start)} + 8px);--d:${(delay + duration).toFixed(2)}s">${esc(label)}</span>`
                : "";

        return `<div class="clip ${kind}" style="${pos}">${inner}</div>${outside}`;
    };

    // "SWE" stays put; the rest types in, holds, and makes way for the next phrase, forever.
    const live = () => {
        const d = PLAYHEAD_START + PLAYHEAD_DURATION + 0.1;
        const step = 0.05;
        const phrases = ROTATING.map((text, k) => {
            const chars = Array.from(text)
                .map((c, i) => `<span style="animation:s${k} 9s linear ${(d + i * step).toFixed(2)}s infinite both">${esc(c)}</span>`)
                .join("");
            const caret = `<span class="caret-wrap" style="animation:s${k} 9s linear ${(d + text.length * step).toFixed(2)}s infinite both"><span class="caret blink"></span></span>`;
            return `<span class="phrase">${chars}${caret}</span>`;
        }).join("");
        return `<span class="txt">SWE</span><span class="rot txt no-rm">${phrases}</span><span class="txt rm">${esc(ROTATING[0])}</span>`;
    };

    const rows = [
        clip(62, 67, "Intern @ClassSolutions", "soft") + clip(67, NOW, "SWE", "live"),
        clip(48, NOW, "Computer Science at FAM", "soft") + clip(NOW, RANGE, "2027", "future"),
        clip(36, NOW, "Web development, self-taught", "strong"),
        clip(0, 36, "Video editor, freelance", "soft"),
    ];
    const tracks = ["Work", "Study", "Build", "Edit"];
    const years = Array.from({ length: 8 }, (_, i) => `<span class="year y${i % 2}" style="left:${pct(i * 12)}">${2020 + i}</span>`).join("");

    return {
        height: 220,
        fonts: ["0,500", "0,600"],
        css: /*css*/ `
            .tl{padding-top:44px}
            .head{display:flex;justify-content:space-between;font-size:12px;font-weight:600;color:var(--mu);margin-bottom:8px;--d:1.15s}
            .mono{font:500 11px ui-monospace,SFMono-Regular,Menlo,monospace}
            .grid{display:grid;grid-template-columns:52px 1fr;column-gap:10px}
            .tracks{display:flex;flex-direction:column;gap:6px;padding-top:22px;font-size:12px;font-weight:500;color:var(--mu);--d:1.2s}
            .tracks span{height:26px;display:flex;align-items:center}
            .area{position:relative}
            .ruler{position:relative;height:16px;margin-bottom:6px;border-bottom:1px solid var(--bd);--d:1.2s}
            .year{position:absolute;bottom:3px;padding-left:4px;border-left:1px solid var(--bd);color:var(--mu)}
            .rows{display:flex;flex-direction:column;gap:6px}
            .row{position:relative;height:26px;border-radius:5px;background:var(--track)}
            @keyframes rev{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
            .clip{position:absolute;top:0;bottom:0;border-radius:5px;padding:0 8px;display:flex;align-items:center;gap:2px;overflow:hidden;white-space:nowrap;font-size:12px;font-weight:600;animation:rev linear both;animation-delay:var(--d);animation-duration:var(--t)}
            .clip.strong,.clip.live{background:var(--fg);color:var(--bg)}
            .clip.soft{background:var(--clip);color:var(--clip-fg)}
            .clip.future{border:1px dashed var(--clip);color:var(--mu)}
            .out{position:absolute;top:0;bottom:0;display:flex;align-items:center;white-space:nowrap;font-size:12px;font-weight:500;color:var(--mu)}
            .live .txt:first-child{margin-right:2px}
            .rot{position:relative;display:block;flex:1;height:100%}
            .phrase{position:absolute;inset:0;display:flex;align-items:center;white-space:pre}
            .caret-wrap{display:inline-flex}
            .caret{display:inline-block;width:1.5px;height:13px;margin-left:2px;background:currentColor}
            @keyframes s0{0%{opacity:0}.1%,26%{opacity:1}26.1%,100%{opacity:0}}
            @keyframes s1{0%,33.2%{opacity:0}33.3%,59.9%{opacity:1}60%,100%{opacity:0}}
            @keyframes s2{0%,66.5%{opacity:0}66.6%,93.2%{opacity:1}93.3%,100%{opacity:0}}
            @keyframes ph{from{left:0}to{left:${pct(NOW)}}}
            .ph{position:absolute;top:18px;bottom:0;width:0;animation:ph ${PLAYHEAD_DURATION}s linear ${PLAYHEAD_START}s both}
            .ph .head-mark{position:absolute;top:-2px;left:-5px;width:10px;height:8px;background:var(--fg);clip-path:polygon(0 0,100% 0,50% 100%);animation:breathe 1.6s ease-in-out ${PLAYHEAD_START + PLAYHEAD_DURATION}s infinite}
            .ph .line{position:absolute;top:4px;bottom:0;left:-.5px;width:1px;background:var(--fg)}
            @keyframes breathe{50%{opacity:.3}}
            @media (max-width:640px){.txt,.out{display:none!important}.grid{grid-template-columns:40px 1fr}.tracks{font-size:11px}.y1{display:none}}
        `,
        html: /*html*/ `
            <div class="tl">
                <div class="head fi"><span>career.prproj</span><span class="mono">${now.year}:${String(now.month).padStart(2, "0")}:${now.day}:${now.hour}</span></div>
                <div class="grid">
                    <div class="tracks fi">${tracks.map((t) => `<span>${t}</span>`).join("")}</div>
                    <div class="area">
                        <div class="ruler mono fi">${years}</div>
                        <div class="rows">${rows.map((r) => `<div class="row">${r}</div>`).join("")}</div>
                        <div class="ph"><div class="head-mark"></div><div class="line"></div></div>
                    </div>
                </div>
            </div>`,
    };
};

/* ------------------------------------------------------------------ routing */

export const sections: Record<string, () => Section> = {
    top,
    "link-portfolio": () => link("portfolio", 0),
    "link-linkedin": () => link("linkedin", 1),
    "link-talk": () => link("talk", 2),
    hero,
    timeline,
};
