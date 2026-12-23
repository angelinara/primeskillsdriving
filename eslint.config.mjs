// No imports: the site has no package.json, so `just lint` runs ESLint through npx.
const browserGlobals = [
  "clearTimeout",
  "console",
  "document",
  "fetch",
  "location",
  "MutationObserver",
  "navigator",
  "requestAnimationFrame",
  "setTimeout",
  "window",
];

export default [
  {
    files: ["public/js/**/*.js"],
    languageOptions: {
      sourceType: "script",
      globals: Object.fromEntries(browserGlobals.map((name) => [name, "readonly"])),
    },
    rules: {
      "no-undef": "error",
      // Top-level functions are called from the HTML pages.
      "no-unused-vars": ["error", { vars: "local" }],
      "no-redeclare": "error",
      "no-dupe-keys": "error",
      "no-unreachable": "error",
      eqeqeq: "error",
    },
  },
];
