import assert from "node:assert/strict";
import test from "node:test";
import { collectLocalThemes, parseLocalTheme, scopeLocalThemeStyles } from "../app/lib/local-themes.mjs";

const validManifest = JSON.stringify({
  id:"custom-theme",
  label:"Custom Theme",
  description:"A local theme.",
  palette:"paper",
  primary:"#18212B",
  secondary:"#D4572E",
  display:"modern",
  body:"editorial",
});

test("an absent local theme directory produces no themes or CSS", () => {
  assert.deepEqual(collectLocalThemes({}, {}, ["paper"]), []);
  assert.equal(scopeLocalThemeStyles([]), "");
});

test("local theme manifests are normalized and their CSS is scoped", () => {
  const path = "/local-themes/custom-theme/theme.json";
  const css = ":scope { --deck-bg:#fff; }\n.slide-canvas { border-radius:1rem; }";
  const [theme] = collectLocalThemes({ [path]:validManifest }, { [path.replace(/theme\.json$/, "theme.css")]:css }, ["paper"]);
  assert.equal(theme.primary, "#18212b");
  assert.equal(theme.local, true);
  assert.match(scopeLocalThemeStyles([theme]), /^@scope \(\[data-deck-theme="custom-theme"\]\)/);
  assert.match(scopeLocalThemeStyles([theme]), /\.slide-canvas/);
});

test("local themes reject malformed or unsafe definitions", () => {
  assert.throws(() => parseLocalTheme("/local-themes/custom-theme/theme.json", "{"), /valid JSON/);
  assert.throws(() => parseLocalTheme("/local-themes/other/theme.json", validManifest), /match its folder name/);
  assert.throws(() => parseLocalTheme("/local-themes/custom-theme/theme.json", validManifest.replace("#18212B", "#fff")), /unsupported theme tokens/);
  assert.throws(() => parseLocalTheme("/local-themes/custom-theme/theme.json", validManifest, "@import url(https://example.com/theme.css);"), /cannot import external styles/);
  assert.throws(() => collectLocalThemes({ "/local-themes/custom-theme/theme.json":validManifest }, {}, ["custom-theme"]), /Theme ids must be unique/);
});
