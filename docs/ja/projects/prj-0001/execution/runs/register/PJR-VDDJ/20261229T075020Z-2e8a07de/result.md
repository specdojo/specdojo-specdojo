---
specdojo:
  id: prj-0001:xer-pjr-vddj-20261229t075020z-2e8a07de
  type: exec-result
  task_id: PJR-VDDJ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-VDDJ/20261229T075020Z-2e8a07de/plan.md
  started_at: "2026-12-29T07:53:14.351Z"
  completed_at: "2026-12-29T09:45:06.418Z"
  agent: agy-opus-executor
---

# Edit Result

## 1. 実施内容

- 入力の一覧のうち PJR-YVPB の 4 番（`nfr-rel-002`）以外を日英で直した。4 番は見本の文から扱いが決まらないため本文を変えず、理由を個票に書いた。bdd・gl の template から作る文書の先頭に schema の宣言行が出るようにし、同梱の template を展開する単体テストを足した。`status` は変えず、英語版の翻訳元のハッシュを合わせた。lint・型検査・テストは流しておらず、追加した単体テストも未実行。

## 2. 変更ファイル

- `cli:docs/en/specdojo/rulebooks/pm-members-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/cbt-contracts-sample.md`: 変更
- `cli:docs/en/specdojo/samples/clis-sample.md`: 変更
- `cli:docs/en/specdojo/samples/ifx-index-sample.yaml`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-bac-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-bps-advisor-report-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-bps-import-reconciliation-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-bps-monthly-journal-file-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-br-monthly-import-content-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-dmd-opening-balance-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-mip-index-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-prj-fact-ledger-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-prj-overview-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-prj-success-criteria-and-acceptance-criteria-sample.md`: 変更
- `cli:docs/en/specdojo/samples/sysd-cross-cutting-policy-sample.md`: 変更
- `cli:docs/en/specdojo/samples/sysd-head-office-product-lookup-sample.md`: 変更
- `cli:docs/en/specdojo/samples/sysd-head-office-sample.md`: 変更
- `cli:docs/en/specdojo/samples/sysd-index-sample.md`: 変更
- `cli:docs/en/specdojo/standards/document-metadata-standard.md`: 変更
- `cli:docs/en/specdojo/templates/bdd-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/gl-template.yaml`: 変更
- `cli:docs/en/translated-from.yaml`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-members-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-contracts-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/clis-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/ifx-index-sample.yaml`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-bac-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-bps-advisor-report-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-bps-import-reconciliation-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-bps-monthly-journal-file-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-br-monthly-import-content-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-dmd-opening-balance-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-mip-index-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-prj-fact-ledger-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-prj-overview-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-prj-success-criteria-and-acceptance-criteria-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/sysd-cross-cutting-policy-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/sysd-head-office-product-lookup-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/sysd-head-office-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/sysd-index-sample.md`: 変更
- `cli:docs/ja/specdojo/standards/document-metadata-standard.md`: 変更
- `cli:docs/ja/specdojo/templates/bdd-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/gl-template.yaml`: 変更
- `cli:src/catalog/generate.ts`: 変更
- `cli:tests/src/deliverable/scaffold.test.ts`: 変更

## 3. 申し送り

- `nfr-rel-002`（瞬断からの自動回復）を CLI の対象とするか対象外とするかは、見本の文から決まらない。扱いを決めてから `cbt-contracts-sample` の母集団か除外に日英で足す。
- 入力の案に無い変更: 宣言行を出すために `cli:src/catalog/generate.ts` を変え、`document-metadata-standard`（日英）に書き方を足した。台帳に足した M-13〜M-17 の ID は、元の仮置きがある会計連携の `prj-overview`・`bac`・`br-monthly-import-content`・成功基準の sample にも添えた。
- 範囲外で残したもの: 開始残高の上書き入力、手書きの帳面の保管年数、普通預金が 1 口座であることは、会計連携の `dmd-opening-balance`・`mip-index` の仮置きだが台帳に行が無い。
- 範囲外で残したもの: 売上登録の契約の呼び方（`contracts/sales.openapi.yaml` と `ifx-api-kinuya-sales.yaml`）と、`cbt-policy-sample`・`cbt-test-code-sample`・`cbt-consistency-sample`・`cxd-sample` の商品照会の契約の書き方は、今回の決まりにそろっていない。
- 出力先のリポジトリに schema が無いとき、生成物の宣言行は公開 URL になる。`bdd-rulebook` は相対パスを必須としているため、公開 URL も認める文を足すかを決める必要がある。
- git 管理外の表示用ページ `cli:docs/ja/specdojo/templates/generated/` の bdd・gl の template は古い案内のまま残っている。検査の前に yaml-pages の作り直しが要る場合がある。
- 一時ファイル `tmp/vddj/edit.mjs` は削除に承認が必要で残った。実行しておらず、commit の対象外。
- rate limit後に agy-opus-executor から opus-executor へ切り替え、2026-12-29T07:55:39.965Z に再開

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-VDDJ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                      | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | -------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-VDDJ` | `cli`      | `feature/next-0230` | `feature/confirmed-sample-fixes` | merged    | not applicable | `7418fcca860867cab0ea53a8c902a940160f911d` | 2026-12-29T09:45:35.653Z |
| `prj-0001:PJR-VDDJ` | `vscode`   | `develop`           | `feature/confirmed-sample-fixes` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T09:45:35.653Z |

<!-- markdownlint-enable MD013 -->
