# Local Development

Document local ports, dev-server expectations, auth callback URLs, build checks,
and environment setup conventions.

## Local themes

- Keep user-defined themes under `local-themes/<id>/`; the entire directory is ignored by the parent repository.
- Require `theme.json` and allow an optional `theme.css`. Validate manifests at build time and fail clearly for malformed tokens, duplicate ids, or a folder/id mismatch.
- Wrap local CSS in a theme-specific CSS scope and reject external CSS imports.
- Do not require the directory to exist. A clean clone builds with the four generic built-in themes.
- Restart the development server when adding or renaming a local theme manifest because file discovery happens at build startup.
