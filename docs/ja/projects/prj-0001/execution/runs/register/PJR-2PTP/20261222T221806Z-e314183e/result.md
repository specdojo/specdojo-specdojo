---
specdojo:
  id: prj-0001:xer-pjr-2ptp-20261222t221806z-e314183e
  type: exec-result
  task_id: PJR-2PTP
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2PTP/20261222T221806Z-e314183e/plan.md
  started_at: "2026-12-22T22:18:18.604Z"
  completed_at: "2026-12-22T22:26:43.226Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 第 12 組の 6 件を原文と全文照合し、英語だけの通読と修正差分の再照合を行った。cli の英語版 5 件を修正し、`templates/sysd-index-template.md` は変更なしとした。個票の作業内容・対応結果・関連ドキュメントを記入した。構造の検査は sandbox で実行できず、親 runner の `cli:test-docs` に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/tsd-recipe.md`: 変更
- `cli:docs/en/specdojo/rulebooks/tsd-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/tsd-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/tsd-index-sample.md`: 変更
- `cli:docs/en/specdojo/samples/tsd-sample.md`: 変更

## 3. 申し送り

- 構造の検査（`specdojo-docs-lint translation-structure` と `cli:tests/docs/specdojo/translations.test.ts`）は executor の実行環境でコマンドが許可されず流せなかった。親 runner の `cli:test-docs` の結果で確かめる。見出し・リンク・コードブロック・表の行数と列数は変えていない。
- 翻訳標準への追加案: 「共通の項目の型・許可値・必須は…を正本とする」の定型訳（the types and allowed values of the common fields …, and for which fields are required）を言い回しの表に足す。この組でも作成ルール 2 件で required status になっていた。範囲の外の `cli:docs/en/specdojo/rulebooks/sld-rulebook.md` に 1 件残っている。
- 用語集への追加案: 「構築」（setup。環境・基盤を整える作業）を足し、build は成果物の build だけに使う。3 件（`tsd-recipe`、`tsd-index-rulebook`、`tsd-index-sample`）で build と訳され、同じ文書の成果物の build と紛れていた。
- 原文側の論点（日本語側は未変更）: (1) `tsd-sample.md` が `max_connections`・`connection_limit`・`shared_buffers` を採用設定一覧では採用値、次の節では推奨値としている。(2) `tsd-sample.md` の復元の手順 2 の「`fly proxy` を起動した別の端末で実行する」が二通りに読める。英語版は proxy を起動した端末とは別の端末と訳している。(3) `tsd-rulebook.md` と `tsd-index-rulebook.md` の「共通の運用」で、整形・lint を含めない先が「業務の動作確認」と「業務の受入確認」で食い違う。(4) 秘密情報の良い例が `tsd-rulebook.md` は「シークレット管理から注入」、`tsd-recipe.md` は「credential store から渡す」で食い違う。
- 未翻訳の参照先: `specdojo:document-metadata-standard`（表示名だけ）と `specdojo:opd-index-sample`（`tsd-sample.md` が章名 “Backup and restore policy (RTO/RPO)” を挙げる）。英語版の追加時に章名・表示名を再照合する。
- 「一覧」の訳が `tsd-index-rulebook.md` の中で list と index に割れていたため index にそろえた。1 件だけのため決まりの案にはせず、索引・一覧の作成ルールをレビューするときの確認点とする。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` の script がない）
- 人の確認が必要: `npx specdojo-docs-lint translation-structure docs/en/specdojo/templates/sysd-index-template.md docs/en/specdojo/recipes/tsd-recipe.md docs/en/specdojo/rulebooks/tsd-rulebook.md docs/en/specdojo/samples/tsd-sample.md docs/en/specdojo/rulebooks/tsd-index-rulebook.md docs/en/specdojo/samples/tsd-index-sample.md`（executor の sandbox でコマンドの実行が許可されず流せなかった。同じ構造を確かめる親 runner の `cli:test-docs`（`cli:tests/docs/specdojo/translations.test.ts`）の結果で確認する）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-2PTP` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-2PTP` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-2PTP` | merged    | not applicable | `2171c29342603692bd37ebab7e10a16710c123a9` | 2026-12-22T22:27:22.701Z |
| `prj-0001:PJR-2PTP` | `vscode`   | `develop`              | `exec/prj-0001-PJR-2PTP` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T22:27:22.701Z |

<!-- markdownlint-enable MD013 -->
