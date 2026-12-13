---
specdojo:
  id: prj-0001:xer-pjr-kv9v-20261213t222135z-e80af15c
  type: exec-result
  task_id: PJR-KV9V
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-KV9V/20261213T222135Z-e80af15c/plan.md
  started_at: "2026-12-13T22:21:42.858Z"
  completed_at: "2026-12-13T22:39:49.986Z"
  agent: opus-executor
  block_reason: "integrate failed: cli: cli: commit failed: git-lock-warning: secret-scan: 0 files, 0 findings; tests/fixtures/d.yaml; Test Files  448 passed / 1 skipped (449); Tests  6704 passed / 5 skipped (6709); i…"
---

# Edit Result

## 1. 実施内容

- Set the 13 old test katas (26 rulebook/sample files) to deprecated, each with a notice pointing to its CBT replacement. dct-test-specs-template and prj-0001 dct-test-specs now declare the 5 CBT katas; imp-test is removed from the impact-analysis template and the prj-0001 catalog. cli doc references are switched and a deprecation note is added to the test-docs chapter of command-reference. catalog validate passes for prj-0001.

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-impact-analysis.yaml`: 変更、+4 / -13 行
- `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-test-specs.yaml`: 変更、+60 / -656 行
- `cli:CHANGELOG.md`: 変更
- `cli:docs/ja/specdojo/guides/civic-tech-starter-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/references/directory-layout-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/atc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/atc-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/etc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/etc-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-interface-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-operations-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-test-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/itc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/itc-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/sac-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/stc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/stc-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/trc-requirements-to-specs-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/trc-requirements-to-tests-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/tsp-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/utc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/utc-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/atc-index-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/atc-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/etc-index-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/etc-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/imp-business-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/imp-data-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/imp-interface-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/imp-test-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/itc-index-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/itc-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-performance-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-usability-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/pm-orchestrator-playbook-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/sac-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/stc-index-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/stc-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/trc-requirements-to-tests-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/tsp-index-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/utc-index-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/utc-sample.md`: 変更
- `cli:docs/ja/specdojo/standards/document-metadata-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/id-and-file-naming-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/test-document-scope-standard.md`: 変更
- `cli:docs/ja/specdojo/templates/dct-impact-analysis-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-test-specs-template.yaml`: 変更
- `cli:packages/docs-site/.vitepress/sidebar-kata-config.ts`: 変更

## 3. 申し送り

- `pm-review-viewpoints.yaml` still lists the 13 deprecated rulebook IDs. The `document_kinds` coverage check (`viewpoint-document-kinds-check`, PJR-VJP8) requires every rulebook under `rulebooks/` to be listed, and the deprecated `cld-rulebook` is listed the same way, so no change was needed.
- `cbt-test-code-rulebook`, `cbt-consistency-rulebook` and `cbt-test-code-recipe` still reference `trc-requirements-to-tests-rulebook` for the `@req:` tag format, which `test-docs generate` also reads. The CBT katas already passed grade, so they were left unchanged. Decide whether to move the tag format into the CBT katas as part of the separate `test-docs generate` rebuild item.
- The `nfr-*-rulebook` files define verification targets as `sac-*` / `stc-*` (for example the nfr-index chapter name SAC/STC), so the `stc-*` IDs and stage names such as 総合テスト in the nfr samples were kept. Only wikilinks to deprecated samples were switched. Raise a separate item to decide whether to move the nfr rulebooks and samples to `cbt-contracts`.
- `test-document-scope-standard` describes only the deprecated 13-type model. A note pointing to CBT was added at the top, but whether to deprecate or rewrite it needs a decision. It is referenced only by `tsp-index-rulebook` and the docs-site sidebar-config.
- prj-0001 `sch-strategy-kata-slim-2.yaml` and `sch-track-kata-slim-2.yaml` list `local_id`s removed from the catalogs (`tsp-index`, `utc-catalog`, `imp-test` and others). They were left unchanged as past records of the finished PJR-MNM5; regenerating the track from that strategy will fail with `local_id` not found.
- `generated/` view pages are git-ignored, so stale copies in a worktree can fail `lint:md`. Rebuild them with yaml-pages before linting if needed.
- In the ticket's work table, row 7 (parent validations: lint:md, validate:schema, npm test) stays open because the parent runner runs them.
- 適用外の検証: `npm run validate:history-links`（validate:history-links is not in the project package.json scripts.）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
