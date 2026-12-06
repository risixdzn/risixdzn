export type ThemeName = "light" | "dark";

export interface Theme {
    /** GitHub's own page background, used where text sits on an inverted surface */
    bg: string;
    fg: string;
    mu: string;
    bd: string;
    track: string;
    clip: string;
    clipFg: string;
}

export const themes: Record<ThemeName, Theme> = {
    light: {
        bg: "#ffffff",
        fg: "#09090b",
        mu: "#71717a",
        bd: "#e4e4e7",
        track: "#f4f4f5",
        clip: "#d4d4d8",
        clipFg: "#09090b",
    },
    dark: {
        bg: "#0d1117",
        fg: "#fafafa",
        mu: "#a1a1aa",
        bd: "#30363d",
        track: "#161b22",
        clip: "#3f3f46",
        clipFg: "#fafafa",
    },
};

export const parseTheme = (value: string | null): ThemeName => (value === "dark" ? "dark" : "light");
