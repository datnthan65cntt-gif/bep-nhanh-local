# Repository Guidelines

## Project Structure & Module Organization

The repository is currently an empty scaffold. No source, test, or asset directories are present yet. As the project grows, keep production code in a clearly named source directory (such as `src/`), automated tests in `tests/` or alongside the modules they cover, and static assets in `assets/`. Group files by feature or responsibility rather than creating broad catch-all folders.

## Build, Test, and Development Commands

No build system or package manifest is present, so there are no repository-defined build, test, or run commands yet. When introducing a toolchain, add its standard manifest and document the exact setup and verification commands here (for example, `npm test` or `pytest`) so contributors can reproduce them from the repository root.

## Coding Style & Naming Conventions

Follow the conventions of the chosen language and framework, and use a formatter or linter when the project adopts one. Keep names descriptive and consistent: use the ecosystem's usual casing for modules, types, functions, and tests. Avoid adding generated files, local environment files, or vendored dependencies unless the project explicitly requires them.

## Testing Guidelines

There is no test framework or coverage requirement configured yet. Add tests with the feature they verify, use clear names that describe the expected behavior, and document the command contributors should run before submitting changes. Include regression tests when fixing defects.

## Commit & Pull Request Guidelines

No Git history is available to establish a commit-message convention. Use concise, imperative commit subjects that explain the change (for example, `Add input validation`). Pull requests should summarize the change, explain relevant context, list verification performed, and include screenshots for user-facing visual changes. Link related issues when available.

## Security & Configuration

Do not commit credentials, tokens, or machine-specific configuration. Provide safe examples in any future environment templates and document required variables without including real secret values.
