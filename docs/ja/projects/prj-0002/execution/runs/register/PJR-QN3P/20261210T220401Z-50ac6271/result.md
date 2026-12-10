---
specdojo:
  id: prj-0002:xer-pjr-qn3p-20261210t220401z-50ac6271
  type: exec-result
  task_id: PJR-QN3P
  mode: edit
  status: complete
  project_id: prj-0002
  origin: register
  plan_ref: runs/register/PJR-QN3P/20261210T220401Z-50ac6271/plan.md
  started_at: "2026-12-10T22:04:01.664Z"
  completed_at: "2026-12-10T22:05:10.161Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- links.ts の githubUrl を specdojo-cli、docsBase を docs.specdojo.org/ja/ に変更。CHANGELOG の Unreleased に 1 行追加。個票の作業内容と対応結果を更新。

## 2. 変更ファイル

- `specdojo-lp:CHANGELOG.md`: 変更
- `specdojo-lp:src/lib/links.ts`: 変更

## 3. 申し送り

- 作業 4（docsBase から作る 6 つのリンクが 200 を返すことの確認）は executor の sandbox では外へつながらないため未実施。統合の後に orchestrator が確かめる。
- githubUrl は <https://github.com/specdojo/specdojo-cli> に決定。組織のページ <https://github.com/specdojo> は候補として個票の対応結果に記録した。
- 適用外の検証: `npm run format:check (in specdojo-lp)`（親 runner が実行する検証のため、executor では実行しない。）
- 適用外の検証: `npm run lint:md`（親 runner が実行する検証のため、executor では実行しない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0002:PJR-QN3P` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository        | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ----------------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0002:PJR-QN3P` | `specdojo-lp`     | `develop`          | `exec/prj-0002-PJR-QN3P` | merged    | not applicable | `762a01d361b6d6a0d5c5c37c0832643dd312f02b` | 2026-12-10T22:05:19.895Z |
| `prj-0002:PJR-QN3P` | `specdojo-assets` | `develop`          | `exec/prj-0002-PJR-QN3P` | unchanged | not applicable | not applicable (no changes)                | 2026-12-10T22:05:19.895Z |

<!-- markdownlint-enable MD013 -->
