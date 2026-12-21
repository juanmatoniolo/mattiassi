import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

// Same palette and typography as the website (app/globals.css).
export const C = {
  bg: "#07080c",
  ink: "#f5f2ec",
  mute: "#a7aab4",
  red: "#ff3b3b",
  amber: "#ffb23b",
};

export const display = loadAnton("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const text = loadInter("normal", { weights: ["500", "700", "800"], subsets: ["latin"] }).fontFamily;

// Safe area for stories: Instagram covers ~220px at the top and ~300px at the bottom.
export const SAFE = { x: 90, top: 230, bottom: 320 };
