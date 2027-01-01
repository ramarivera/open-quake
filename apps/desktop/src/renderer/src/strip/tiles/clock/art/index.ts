import type { ThemeId } from "../../../../../../shared/clock-style";
import { animeArt } from "./anime";
import { auroraArt } from "./aurora";
import { cyberArt } from "./cyber";
import { seasonArt } from "./season";
import { tacticalArt } from "./tactical";

/**
 * Each theme maps to a function that generates a 1920×480 SVG with a fixed seed.
 * The scenes follow DK-Suite's composition notes for its clock backgrounds
 * (`app-resources/clock-bg/theme-*.jpg`).
 */
const SCENES: Readonly<Record<ThemeId, () => string>> = {
	season: seasonArt,
	cyber: cyberArt,
	anime: animeArt,
	tactical: tacticalArt,
	aurora: auroraArt,
};

export function themeArtSvg(themeId: ThemeId): string {
	return SCENES[themeId]();
}

const urls = new Map<ThemeId, string>();

/** Built once per theme and reused by the strip, the preview and thumbnails. */
export function themeArtUrl(themeId: ThemeId): string {
	let url = urls.get(themeId);
	if (!url) {
		url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(themeArtSvg(themeId))}`;
		urls.set(themeId, url);
	}
	return url;
}
