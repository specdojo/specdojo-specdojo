---
specdojo:
  id: prj-0001:xer-pjr-xbpw-20261224t163502z-84faf8e6
  type: exec-result
  task_id: PJR-XBPW
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XBPW/20261224T163502Z-84faf8e6/plan.md
  started_at: "2026-12-24T16:35:14.877Z"
  completed_at: "2026-12-24T16:48:58.865Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `related: true` の親の検証が、ディレクトリを走査して規則を確かめるテストをコードから自動で見分け、走査する範囲の変更で選ぶようにした。PJR-3WFM と同じ変更で `git-environment-isolation.test.ts` が選ばれる。選ばれる件数の増加は、試した 7 種類の変更で全件の 6% 以下。変更ファイルは `cli:src/exec/source-scans.ts`（新規）、`cli:src/exec/related-tests.ts`、`cli:tests/src/exec/source-scans.test.ts`（新規）、`cli:tests/src/exec/related-tests.test.ts`、`cli:tests/repo/related-tests-selection.test.ts`（新規）、`cli:docs/ja/specdojo/guides/exec-config-guide.md`、`cli:docs/en/specdojo/guides/exec-config-guide.md`、個票 PJR-XBPW。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:src/exec/related-tests.ts`: 変更
- `cli:tests/src/exec/related-tests.test.ts`: 変更
- `cli:src/exec/source-scans.ts`: 追加
- `cli:tests/repo/related-tests-selection.test.ts`: 追加
- `cli:tests/src/exec/source-scans.test.ts`: 追加

## 3. 申し送り

- 保護された設定の変更の案（反映は利用者の判断）: `.specdojo/exec-defaults.yaml` の `cli` の `test-docs` は `paths` に `docs/en/specdojo/**` が無く、英語の文書だけを変えた run では `translations.test.ts` が流れない。`paths` に `docs/en/specdojo/**` を足す。`english-docs-japanese.test.ts` は `vitest.docs.config.ts` の一覧にも無いため、流すなら一覧にも足す。
- 見逃しうる場合: 子プロセスのコマンドやツールの中だけの走査、読み込んだ関数がさらに別のモジュールに任せる走査、`require` や別名を通して呼ぶ関数の走査、範囲の一部だけがコードに書かれた走査。洗い出した検査では `tests/packages/docs-lint/yaml-deliverable-type.test.ts` が該当し選ばれないが、`docs/ja/specdojo/**` の変更では `test-docs` が流す。残りは夜間とリリース前の全件のテストで見つける。
- CHANGELOG の文案（区分: 修正）: 親の検証の `related: true` が、`src/` や文書のディレクトリを走査して規則を確かめるテストを選ばず、違反を見逃すことがあった問題を直した。走査する範囲のファイルを変えると選ばれ、選んだ理由は evidence の `test_selection` に残る（PJR-XBPW）。
- 全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。
- 作業用の `tmp/xbpw/scan.mjs`（未使用、commit の対象外）は、削除の権限が無く project の worktree に残っている。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` script が無い（実行して Missing script を確認）。個票に Markdown リンクは書いていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-XBPW` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-XBPW` | `cli`      | `feature/post-0200-fixes` | `exec/prj-0001-PJR-XBPW` | merged    | not applicable | `19c06f07b1f052d19ea1baacff9959b6f1c42c70` | 2026-12-24T16:49:43.726Z |
| `prj-0001:PJR-XBPW` | `vscode`   | `develop`                 | `exec/prj-0001-PJR-XBPW` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T16:49:43.726Z |

<!-- markdownlint-enable MD013 -->
