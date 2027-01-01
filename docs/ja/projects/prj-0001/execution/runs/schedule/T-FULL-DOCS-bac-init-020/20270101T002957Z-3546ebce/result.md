---
specdojo:
  id: prj-0001:xer-t-full-docs-bac-init-020-20270101t002957z-3546ebce
  type: exec-result
  task_id: T-FULL-DOCS-bac-init-020
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-bac-init-020/20270101T002957Z-3546ebce/plan.md
  started_at: "2027-01-01T00:30:11.494Z"
  completed_at: "2027-01-01T00:33:53.451Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-init.md
---

# Edit Result

## 1. 実施内容

- 業務受入条件（初期セットアップ）`cli:docs/ja/product/050-business-acceptance-criteria/bac-init.md` を `draft` で新規作成した。
- 内容は BAC-01 から BAC-06（一括の初期化、対話の入口、事前確認、不正な条件での停止、既存内容の保護、失敗後の再実施）、実装との対応表、未決事項である。
- 根拠は両 BPS、AC-01、`cli` の `src/init/` と `src/project/` の実装、`PJR-CVYM` と `PJR-CFMZ` の記録である。
- BAC-06 のうち agent への委譲に関わる範囲（途中停止後の再実施で agent の名簿と実行の設定を補うか）は保留とした。
- 親 runner の検査は、`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` の適用分が成功した。適用外の検査は `not_applicable` となった。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-init.md`: 初期セットアップの業務受入条件を `draft` で新規作成した。受入対象と対象者、BAC-01 から BAC-06 の受入条件、実装との対応表、未決事項を記述した。`based_on` には `bps-init-required`、`bps-init-optional`、`prj-0001:prj-success-criteria-and-acceptance-criteria` を指定した。

## 3. 申し送り

- 進め方と型の適用: rulebook `specdojo:bac-rulebook`、recipe・sample・template の `bac-*`、両 BPS、`prj-success-criteria-and-acceptance-criteria`、`prj-overview`、隣接の `bac-catalog-planning` を参照した。文脈で任された外部調査や提案値はなく、本文の `_CONTEXT_` もない。数値・期日・合意は追加していない。確認分担の表は `_ASSUMPTION_` とした。
- 未決 (`ARC`・`PO`): 途中停止後の一括の再実施では、`--exec` を付けない限り agent の名簿と実行の設定を補わず、未選択 provider の定義も置かない (`cli:src/init/init.ts` の `configuresExec`・`placesAllProviders`)。`bps-init-required` の「同じ条件で不足分を補う」と整合させる必要がある。BAC-06 のこの範囲は保留とした。登録簿の項目は未起票。
- `bps-init-optional` が現行の実装と `PJR-CFMZ` の決定に追いついていない。(1) provider なしや未選択でも、新規リポジトリでは全 provider の定義・名簿・実行の設定を置く。(2) 既存の agent の名簿と実行の設定はスキップでなく不足分を追記する (`E-02` と食い違う)。(3)「委譲の要否」の条件は新規では不要。(4) 復元の根拠の `src/commands/init.ts` は、処理が `src/init/init.ts` にある。本書は実装と `bps-init-required` に合わせたので、次に BPS を直す。
- `bps-init-required` の終了点は「最初の起票へ進める」だが、登録簿なしの経路では起票先がない。BAC-01 の C-03 は起票を期待結果に含めていない。終了点の表現を BPS で確かめる。
- C-15 (`package.json` がない場合のスキップ表示) と C-17 (配布原本に定義がない場合の停止) は BPS を根拠にしており、実装では確かめていない。受入テスト設計の前に `QE` が確かめる。
- 後続: `trc-requirements-to-specs` の「未作成の業務受入条件」と `cbt-smoke` の `bac-init` 未作成の `_TODO_` は、本書の作成を受けて更新が要る (本タスクの対象外)。
- 型の気づき: `specdojo:bac-rulebook` の本文要件「概要」と `specdojo:bac-template` の役割表は、確認者と合意対象の記載を必須にしている。一方、本タスクの plan の BA のレビュー観点は「確認・承認する役割の割り当ては本文に求めない」としており食い違う。今回は rulebook を優先して表を置いた。直し方の案は、rulebook の要件を「合意対象」だけにして役割は適用先のメンバー定義へ委ねるか、plan 側の観点の文に BAC の例外を書くこと。
- 適用外の検証: `npm run validate:catalog`（`docs/ja/projects/` 配下の成果物は変更していない）
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルは変更していない）

## 4. 進め方と型の適用

rulebook `specdojo:bac-rulebook`、`bac-*` の recipe・sample・template、両 BPS、`prj-success-criteria-and-acceptance-criteria`、`prj-overview`、隣接の `bac-catalog-planning` を参照して下書きした。文脈で任された外部調査や提案値はなく、本文に `_CONTEXT_` の指示もない。数値・期日・合意は追加していない。確認分担の表は `_ASSUMPTION_` とした。未決事項は、途中停止後の再実施で agent の名簿と実行の設定を補うか（`ARC`、`PO`）、2 件目以降のプロジェクト追加をどの業務の流れで受け入れるか（`BA`、`ARC`）、本書の受入の試行（`QE`、`BA`、`PO`、全シナリオ未試行）である。型の気づきと BPS との食い違いは申し送りに記載した。
