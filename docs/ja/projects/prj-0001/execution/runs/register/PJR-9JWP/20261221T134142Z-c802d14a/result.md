---
specdojo:
  id: prj-0001:xer-pjr-9jwp-20261221t134142z-c802d14a
  type: exec-result
  task_id: PJR-9JWP
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-9JWP/20261221T134142Z-c802d14a/plan.md
  started_at: "2026-12-21T13:47:12.985Z"
  completed_at: "2026-12-21T15:13:20.838Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- docs-lint の MD063（no-unbalanced-html-tags）と、配布する pre-commit の雛形・result の書く前の検査・テスト・説明の文書は前回の試行で実装済み。今回は cli に一時テスト 6 件が残っていないことを確かめ、個票の申し送りから「一時ファイルの削除」の項を外した。関係する単体テスト 45 件が通った。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/docs-editing-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:packages/docs-lint/README.md`: 変更
- `cli:packages/docs-lint/bin/specdojo-docs-lint.js`: 変更
- `cli:src/exec/result-markdownlint.ts`: 変更
- `cli:templates/lefthook/tools/specdojo-pre-commit.mjs`: 変更
- `cli:tests/packages/docs-lint/specdojo-docs-lint-worktree.integration.test.ts`: 変更
- `cli:tests/src/exec/result-markdownlint.test.ts`: 変更
- `cli:tests/templates/lefthook/tools/specdojo-pre-commit.integration.test.ts`: 変更
- `cli:vitest.unit.config.ts`: 変更
- `cli:packages/docs-lint/src/markdownlint-rule-no-unbalanced-html-tags.cjs`: 追加
- `cli:tests/helpers/docs-site-template.ts`: 追加
- `cli:tests/packages/docs-lint/markdownlint-rule-no-unbalanced-html-tags.test.ts`: 追加

## 3. 申し送り

- このリポジトリの個票の commit で効くのは、新しい specdojo と `@specdojo/docs-lint` をリリースして導入し、`tools/specdojo-pre-commit.mjs` を配布物から更新した後になる。このファイルは配布の写しなので直していない。
- リリースでは `cli:packages/docs-lint/package.json` の版を上げる。保護された設定のため変えていない。
- `@specdojo/docs-lint` を入れていない利用者の hook では MD063 は動かず、今までどおり markdownlint-cli だけが動く。
- 新しい hook では、`lint:md` だけにあった MD061 と MD062 も commit の時に効く。
- CHANGELOG に書く事項: docs-lint に MD063（`no-unbalanced-html-tags`）を足し、文書サイトの組み立てを止める HTML のタグを `lint:md` で見つける。配布する pre-commit は、docs-lint があれば独自の規則（MD061・MD062・MD063）も流す。効かせるには `tools/specdojo-pre-commit.mjs` を更新する。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links の script が無い。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-9JWP` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                              | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-9JWP` | `cli`      | `feature/prj-0001/docs-site-breaking-tag-check` | `exec/prj-0001-PJR-9JWP` | merged    | not applicable | `0b9447614694015bfb4c916cb8e782372ce2b055` | 2026-12-21T15:14:02.011Z |
| `prj-0001:PJR-9JWP` | `vscode`   | `develop`                                       | `exec/prj-0001-PJR-9JWP` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T15:14:02.011Z |

<!-- markdownlint-enable MD013 -->
