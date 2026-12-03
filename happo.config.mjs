import { loadEnvFile } from "node:process";
import { defineConfig } from "happo";

try {
  loadEnvFile(".env");
} catch (error) {
  console.log("No .env file found");
}

// The web font. v7 blocks every other external request, golfbox's player
// images included, so they can't change a screenshot between runs.
const allowedHostnames = ["fonts.googleapis.com", "fonts.gstatic.com"];

export default defineConfig({
  apiKey: process.env.HAPPO_API_KEY,
  apiSecret: process.env.HAPPO_API_SECRET,
  integration: {
    type: "storybook",
    configDir: ".storybook",
  },
  targets: {
    chrome: { type: "chrome", viewport: "1024x768", allowedHostnames },
    "chrome-dark": {
      type: "chrome",
      viewport: "1024x768",
      prefersColorScheme: "dark",
      allowedHostnames,
    },
    "safari-mobile": { type: "safari", viewport: "390x844", allowedHostnames },
    "safari-mobile-dark": {
      type: "safari",
      viewport: "390x844",
      prefersColorScheme: "dark",
      allowedHostnames,
    },
  },
});
