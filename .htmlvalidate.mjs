// No imports: the site has no package.json, so `just lint` runs html-validate through npx.
export default {
  root: true,
  extends: ["html-validate:recommended"],
  rules: {
    // Style preferences, not mistakes.
    "doctype-style": "off",
    "no-inline-style": "off",
    "void-style": "off",
    // Allow a plain "&" in text where it can't be misread.
    "no-raw-characters": ["error", { relaxed: true }],
  },
};
