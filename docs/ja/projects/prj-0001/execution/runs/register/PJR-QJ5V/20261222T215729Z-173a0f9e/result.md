---
specdojo:
  id: prj-0001:xer-pjr-qj5v-20261222t215729z-173a0f9e
  type: exec-result
  task_id: PJR-QJ5V
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-QJ5V/20261222T215729Z-173a0f9e/plan.md
  started_at: "2026-12-22T21:57:44.534Z"
  completed_at: "2026-12-22T22:05:03.801Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 対象の 6 件の英語版を cli:docs/en/specdojo/ の同じ相対パスに status: draft で追加し、個票の作業内容と対応結果を更新した。構造の検査 translation-structure は権限の制約で executor では実行できず、親の検証 cli:test-docs に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/tsd-recipe.md`: 追加
- `cli:docs/en/specdojo/rulebooks/tsd-index-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/tsd-rulebook.md`: 追加
- `cli:docs/en/specdojo/samples/tsd-index-sample.md`: 追加
- `cli:docs/en/specdojo/samples/tsd-sample.md`: 追加
- `cli:docs/en/specdojo/templates/sysd-index-template.md`: 追加

## 3. 申し送り

- 構造の検査（cli:tests/docs/specdojo/translations.test.ts）は executor では未確認。親の検証 cli:test-docs の結果で確かめる。用語の warning は未確認。
- 英語版がまだ無い参照先: specdojo:opd-index-sample（章の名前を “Backup and restore policy (RTO/RPO)” と仮に訳した。英語版ができた時に照合する）、specdojo:document-metadata-standard（表示名だけの参照）。
- 用語集に無い語の訳: 技術スタック詳細定義 = detailed technology stack definition、技術領域 = technology area、分冊・別冊 = separate document、動作確認 = operation check、切り戻し = switch back、切り分け = isolating the cause、店頭タブレット = shop tablet、開発端末 = development machine、作業端末 = operations machine。場所は個票の対応結果に記載した。用語集へ足すかの判断が残る。
- 適用外の検証: `npm run validate:history-links`（個票のあるプロジェクトリポジトリの package.json に validate:history-links script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-QJ5V` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-QJ5V` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-QJ5V` | merged    | not applicable | `25ebfea7c1c0a0fdb7d43375158165a6e5376bd5` | 2026-12-22T22:05:44.494Z |
| `prj-0001:PJR-QJ5V` | `vscode`   | `develop`              | `exec/prj-0001-PJR-QJ5V` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T22:05:44.494Z |

<!-- markdownlint-enable MD013 -->
