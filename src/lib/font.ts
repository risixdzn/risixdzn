/**
 * An SVG shown through <img> can't load anything from outside, so a Google Fonts
 * @import is silently ignored. Instead we fetch a subset of Rethink Sans on the
 * server and inline it as base64 @font-face rules.
 */

// Every character the README can render. Google Fonts subsets the files to these.
const GLYPHS =
    " !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~" +
    "ãáàâçéêíóôõúÃÁÇÉÍÓÚ·—–’";

// Google Fonts only serves woff2 to browsers it recognises.
const UA =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

/** ital,wght tuples, e.g. "0,400" or "1,500" */
export type FontStyle = `${0 | 1},${number}`;

const cache = new Map<string, Promise<string>>();

async function load(styles: FontStyle[]): Promise<string> {
    const url =
        "https://fonts.googleapis.com/css2?family=Rethink+Sans:ital,wght@" +
        styles.join(";") +
        "&text=" +
        encodeURIComponent(GLYPHS);

    const css = await fetch(url, { headers: { "User-Agent": UA } }).then((r) => {
        if (!r.ok) throw new Error(`Google Fonts responded ${r.status}`);
        return r.text();
    });

    const urls = Array.from(new Set(Array.from(css.matchAll(/url\((https:[^)]+)\)/g), (m) => m[1])));
    const data = await Promise.all(
        urls.map(async (u) => {
            const res = await fetch(u, { headers: { "User-Agent": UA } });
            if (!res.ok) throw new Error(`Font file responded ${res.status}`);
            return [u, Buffer.from(await res.arrayBuffer()).toString("base64")] as const;
        })
    );

    return data.reduce((out, [u, b64]) => out.split(u).join(`data:font/woff2;base64,${b64}`), css);
}

/** Inline @font-face rules for the given styles, or "" if the fonts can't be fetched. */
export async function fontFaces(styles: FontStyle[]): Promise<string> {
    const sorted = Array.from(new Set(styles)).sort();
    const key = sorted.join(";");
    if (!cache.has(key)) {
        cache.set(
            key,
            load(sorted).catch((err) => {
                console.error("[font]", err);
                cache.delete(key); // try again on the next request
                return "";
            })
        );
    }
    return cache.get(key)!;
}
