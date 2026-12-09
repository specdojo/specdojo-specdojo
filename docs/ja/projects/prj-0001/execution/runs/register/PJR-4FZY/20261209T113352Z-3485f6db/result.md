---
specdojo:
  id: prj-0001:xer-pjr-4fzy-20261209t113352z-3485f6db
  type: exec-result
  task_id: PJR-4FZY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4FZY/20261209T113352Z-3485f6db/plan.md
  started_at: "2026-12-09T11:33:58.508Z"
  completed_at: "2026-12-09T11:54:35.950Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 再開の run で、オーケストレーターが済ませた NEW-05（`archive-links.ts` とそのテストの `git rm`）と NEW-08（`cli-verb-taxonomy.test.ts` の `tests/repo/` への `git mv`）を確かめた。`specdojo-cli` に `archive-links` への参照は残っておらず、移したテストの import の深さは変わらない。個票の作業内容と対応結果を直した。関係するテストは executor の sandbox から起動を拒まれたため、親の検証の `cli:test-unit` に任せる。

## 2. 変更ファイル

- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-index.md`: 変更
- `cli:docs/ja/specdojo/guides/docs-structure-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/project-move-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:eslint.config.js`: 変更
- `cli:packages/docs-lint/src/lint-changed.d.mts`: 変更
- `cli:packages/docs-lint/src/lint-changed.mjs`: 変更
- `cli:packages/docs-site/.vitepress/archive-links.ts`: 削除
- `cli:packages/docs-site/.vitepress/config.mts`: 変更
- `cli:src/exec/watch-events.ts`: 変更
- `cli:src/exec/watch-scan.ts`: 変更
- `cli:src/git/git.ts`: 変更
- `cli:tests/packages/docs-site/archive-links.test.ts`: 削除
- `cli:tests/repo/cli-verb-taxonomy.test.ts`: 名前の変更（cli:tests/src/cli-verb-taxonomy.test.ts から）
- `cli:tests/repo/vitest-config.test.ts`: 変更
- `cli:tests/setup/git-environment.ts`: 変更
- `cli:tests/src/exec/watch-scan.test.ts`: 変更
- `cli:tests/src/git/git.integration.test.ts`: 変更
- `cli:tests/tools/lint-changed.test.ts`: 変更

## 3. 申し送り

- NEW-05・NEW-08 は済んだ。移した `cli:tests/repo/cli-verb-taxonomy.test.ts` と docs-site のテストは executor の sandbox で起動を拒まれたため、親の検証の `cli:test-unit` で確かめる。
- 別項目に分ける候補（起票はオーケストレーター）: NAM-10、SOL-06、SPL-05、SPL-06。案と調べた範囲は個票の「残課題」にある。
- NEW-09・SPL-04（保護された設定）の案は、個票の「方針の判断と保護された設定の案」にある。反映には利用者の承認が要る。POL-05 を置くかは利用者が決める。
- runner のコード（`cli:src/git/git.ts`・`cli:src/exec/watch-events.ts`・`cli:src/exec/watch-scan.ts`）を変えたため、統合の後に dist を作り直して JSEY の smoke を流す。
- CHANGELOG の文案は個票の「CHANGELOG に書く事項」にある。`CHANGELOG.md` 自体は変えていない。
- 適用外の検証: `npm run validate:history-links`（このプロジェクトリポジトリの package.json に validate:history-links スクリプトが無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-4FZY` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch           | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-4FZY` | `cli`      | `feature/post-split-cleanup` | `exec/prj-0001-PJR-4FZY` | merged    | not applicable | `88102a4aacf77ca1cb008ffbda2723a360d90c2a` | 2026-12-09T12:01:49.803Z |
| `prj-0001:PJR-4FZY` | `vscode`   | `feature/post-split-cleanup` | `exec/prj-0001-PJR-4FZY` | unchanged | not applicable | not applicable (no changes)                | 2026-12-09T12:01:49.803Z |

<!-- markdownlint-enable MD013 -->
