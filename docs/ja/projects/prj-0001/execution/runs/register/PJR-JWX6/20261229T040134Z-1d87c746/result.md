---
specdojo:
  id: prj-0001:xer-pjr-jwx6-20261229t040134z-1d87c746
  type: exec-result
  task_id: PJR-JWX6
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-JWX6/20261229T040134Z-1d87c746/plan.md
  started_at: "2026-12-29T04:14:31.812Z"
  completed_at: "2026-12-29T06:13:01.740Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 日英の sf-index-template.md と tsd-template.md の HTML コメント 4 か所を山括弧を使わない書き方に直し、英語版の翻訳元のハッシュを更新した。統合先の版の日英の deliverables-reference.md に 4 種の template へのリンクを足し直し、英語版のハッシュを更新した。個票の対応結果も更新した。template が scaffold で使われることは未確認で、その旨を個票に記載している。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/en/specdojo/rulebooks/sf-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/sf-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/tsd-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/tsd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/sf-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/sf-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/tsd-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/tsd-rulebook.md`: 変更
- `cli:docs/en/specdojo/templates/sf-index-template.md`: 追加
- `cli:docs/en/specdojo/templates/sf-template.md`: 追加
- `cli:docs/en/specdojo/templates/tsd-index-template.md`: 追加
- `cli:docs/en/specdojo/templates/tsd-template.md`: 追加
- `cli:docs/ja/specdojo/templates/sf-index-template.md`: 追加
- `cli:docs/ja/specdojo/templates/sf-template.md`: 追加
- `cli:docs/ja/specdojo/templates/tsd-index-template.md`: 追加
- `cli:docs/ja/specdojo/templates/tsd-template.md`: 追加

## 3. 申し送り

- `deliverable scaffold` は executor の権限では流せておらず、4 種 (`sf-index`・`sf`・`tsd-index`・`tsd`) の template が使われることは未確認。使い捨てのリポジトリで流して確かめる。
- `index kata-column` は権限で実行できず、日英の `deliverables-reference.md` は手で編集した。`index kata-column --check` で差が出ないことは未確認。
- CHANGELOG に書く事項: システム機能一覧・システム化機能仕様・技術スタック一覧・技術スタック詳細定義の template（日本語・英語）を追加した。`deliverable scaffold` は、この 4 種の文書を template から作る。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links がない（実行すると Missing script になる））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-JWX6` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                       | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | --------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-JWX6` | `cli`      | `feature/next-0230` | `feature/templates-function-test` | merged    | not applicable | `c3506a8d53bc9ae98eda4bef3f27f8c17a13a0a8` | 2026-12-29T06:27:53.383Z |
| `prj-0001:PJR-JWX6` | `vscode`   | `develop`           | `feature/templates-function-test` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T06:27:53.383Z |

<!-- markdownlint-enable MD013 -->
