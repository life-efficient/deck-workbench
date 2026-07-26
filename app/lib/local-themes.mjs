const palettes = new Set(["paper", "bio", "ink", "ocean"]);
const typographySets = new Set(["modern", "editorial", "technical"]);
const hexColor = /^#[0-9a-f]{6}$/i;
const themeId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function parseLocalTheme(path, raw, css) {
  let value;
  try { value = JSON.parse(raw); } catch { throw new Error(`${path} must contain valid JSON.`); }
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error(`${path} must contain a theme object.`);
  if (typeof value.id !== "string" || !themeId.test(value.id)) throw new Error(`${path} theme id must use lowercase kebab-case.`);
  const folderId = path.split("/").at(-2);
  if (folderId !== value.id) throw new Error(`${path} theme id must match its folder name.`);
  if (typeof value.label !== "string" || !value.label.trim() || typeof value.description !== "string" || !value.description.trim()) throw new Error(`${path} must provide a label and description.`);
  if (!palettes.has(value.palette) || !hexColor.test(value.primary) || !hexColor.test(value.secondary) || !typographySets.has(value.display) || !typographySets.has(value.body)) {
    throw new Error(`${path} contains unsupported theme tokens.`);
  }
  if (css && /@(?:import|namespace)\b/i.test(css)) throw new Error(`${path.replace(/theme\.json$/, "theme.css")} cannot import external styles.`);
  return {
    id:value.id,
    label:value.label.trim(),
    description:value.description.trim(),
    palette:value.palette,
    primary:value.primary.toLowerCase(),
    secondary:value.secondary.toLowerCase(),
    display:value.display,
    body:value.body,
    css,
    local:true,
  };
}

export function collectLocalThemes(themeFiles, cssFiles, reservedIds = []) {
  const themes = Object.entries(themeFiles).map(([path, raw]) => parseLocalTheme(path, raw, cssFiles[path.replace(/theme\.json$/, "theme.css")]));
  const allIds = [...reservedIds, ...themes.map(theme => theme.id)];
  const duplicateIds = allIds.filter((id, index) => allIds.indexOf(id) !== index);
  if (duplicateIds.length > 0) throw new Error(`Theme ids must be unique: ${[...new Set(duplicateIds)].join(", ")}.`);
  return themes;
}

export function scopeLocalThemeStyles(themes) {
  return themes.filter(theme => theme.css).map(theme => `@scope ([data-deck-theme="${theme.id}"]) {\n${theme.css}\n}`).join("\n");
}
