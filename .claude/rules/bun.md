# Checks to run after edits

This repo uses Bun's built-in tools, configured in `bunfig.toml`. They need Bun 1.5 or later (`bun --version`); there is nothing to install in the project.

After changing code, run:

- `bun lint`
- `bun fmt`
- `bun check -p scripts/typecheck` (types of the Supabase functions)

If Bun is missing or older than 1.5, say so instead of skipping the checks.
