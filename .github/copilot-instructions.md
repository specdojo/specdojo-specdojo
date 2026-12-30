# SpecDojo Project Copilot Instructions

## 1. Project Overview

This repository holds the records of the SpecDojo projects: the project registers, execution records, deliverable catalogs, schedules, jobs, routines, and agent settings. The `main` branch holds only the settings shared by all projects, and each project keeps its records on its own `project/<project-id>/develop` branch. The CLI and the kata documents live in the sibling `specdojo-cli` repository, and the VS Code extension in `specdojo-vscode`. Paths written as `cli:<path>` or `vscode:<path>` refer to those repositories (see `repos` in `.specdojo/specdojo.config.json`).

## 2. Working Rules

- Respond in Japanese unless the task explicitly requires another language.
- Before changing files, read the relevant guide, rulebook, or standard. The guides are installed with the CLI under `node_modules/specdojo/docs/ja/specdojo/`.
- Keep changes scoped to the requested task.
- Treat SpecDojo exec plans as task-specific instructions.
- Do not invent project facts.

## 3. Safety

- Do not read credentials, private keys, `.env`, `.env.*`, or `secrets/`.
- Do not run destructive Git commands unless explicitly requested.
- Do not run `git push`. Only the interactive orchestrator may push, through `npx specdojo guarded-push --project <project-id>`, limited to `project/<project-id>/develop` and `feature/<project-id>/*` (for a product repository given with `--repo <name>`, its integration branch, `feature/<project-id>/*`, single-segment `feature/<topic>`, `release/<topic>` and `hotfix/<topic>`, and the preview branch declared in `repos[].preview_branch`, sent as a fast-forward of the integration branch tip): show the branch, remote, commit range and count with `npx specdojo push-range` first (read-only, no approval needed), and get the user's approval for every push. Never push main, tags, or rewritten history. Executors and reporters never use this entry. Pushes to sync branches stay with the specdojo commands (`register ... --commit`, `exec run`, `register branch-push`).
- Do not commit generated local settings, auth files, session files, or dependency directories.

## 4. Validation

- Markdown lint: `npm run -s lint:md`
- Frontmatter lint: `npm run lint:fm`
- Changed files only: `npm run lint:md:changed` and `npm run lint:fm:changed`
- Diagrams: `npm run lint:mermaid` and `npm run lint:d2`
- Records and register: `npx specdojo exec validate --project <project-id> --records-only` and `npx specdojo register build --project <project-id>`
