---
specdojo:
  id: prj-0001:xer-pjr-6g0v-20261223t061236z-ae7e24b8
  type: exec-result
  task_id: PJR-6G0V
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-6G0V/20261223T061236Z-ae7e24b8/plan.md
  started_at: "2026-12-23T06:14:49.412Z"
  completed_at: "2026-12-23T06:25:41.164Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 完成例 13 件の英語版を cli:docs/en/specdojo/samples/ に status: draft で新規作成し、個票の作業内容・対応結果・関連ドキュメントを更新した。行数・表の行数・リンクの並び・図の日本語を含まない行は原文と一致。日本語は摘要の例 1 か所だけに理由付きで残した。translation-structure は起動できず、構造の error と用語の warning は未確認。

## 2. 変更ファイル

- `cli:docs/en/specdojo/samples/kinuya-accounting-bac-sample.md`: 追加
- `cli:docs/en/specdojo/samples/kinuya-accounting-bes-advisor-report-sent-sample.md`: 追加
- `cli:docs/en/specdojo/samples/kinuya-accounting-bes-import-reconciled-sample.md`: 追加
- `cli:docs/en/specdojo/samples/kinuya-accounting-bes-journal-file-issued-sample.md`: 追加
- `cli:docs/en/specdojo/samples/kinuya-accounting-bps-advisor-report-sample.md`: 追加
- `cli:docs/en/specdojo/samples/kinuya-accounting-bps-import-reconciliation-sample.md`: 追加
- `cli:docs/en/specdojo/samples/kinuya-accounting-bps-monthly-journal-file-sample.md`: 追加
- `cli:docs/en/specdojo/samples/kinuya-accounting-br-journal-mapping-sample.md`: 追加
- `cli:docs/en/specdojo/samples/kinuya-accounting-br-monthly-import-content-sample.md`: 追加
- `cli:docs/en/specdojo/samples/kinuya-accounting-br-receivable-check-sample.md`: 追加
- `cli:docs/en/specdojo/samples/kinuya-accounting-cdfd-bridge-sample.md`: 追加
- `cli:docs/en/specdojo/samples/kinuya-accounting-cdfd-overview-sample.md`: 追加
- `cli:docs/en/specdojo/samples/kinuya-accounting-dmd-opening-balance-sample.md`: 追加

## 3. 申し送り

- 構造の検査: specdojo-docs-lint translation-structure は executor から起動できなかった。error は親の検証の test:docs で、用語の warning の一覧は orchestrator が確かめる。
- 日本語を残した箇所: kinuya-accounting-br-journal-mapping-sample の M-05 の摘要の例だけ。翻訳標準の、バッククォートの中の値は日本語のまま残して英語の説明を添える決まりに従った。
- 用語集に無い会計の語と訳は、個票の対応結果の「用語集に無い語」に一覧にした。第 18 組（PJR-17K6）の会計の完成例 4 件も同じ題材のため、同じ訳を使う必要がある。
- 英語版がまだ無い参照先（第 18 組の対象）: kinuya-accounting-prj-success-criteria-and-acceptance-criteria-sample、kinuya-accounting-mip-index-sample、kinuya-accounting-prj-overview-sample、kinuya-accounting-prj-scope-sample（`based_on` だけ）。英語版の表題ができたら、リンクの表示名と照らす。
- 原文で確かめたい点: kinuya-accounting-bps-import-reconciliation-sample の E-01 の処置「年度を切り替えていなければ、前の年度に戻せるか確かめる」は、条件が逆の可能性がある。訳は原文どおりにした。原文を直すときは訳も直す。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-6G0V` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-6G0V` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-6G0V` | merged    | not applicable | `f89981683f1a31ec5fb831a0f4b2eea9f2d15941` | 2026-12-23T06:26:23.719Z |
| `prj-0001:PJR-6G0V` | `vscode`   | `develop`              | `exec/prj-0001-PJR-6G0V` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T06:26:23.719Z |

<!-- markdownlint-enable MD013 -->
