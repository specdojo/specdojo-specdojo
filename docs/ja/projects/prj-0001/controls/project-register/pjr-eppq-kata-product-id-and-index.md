---
specdojo:
  id: prj-0001:pjr-eppq-kata-product-id-and-index
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: PM
  registered_at: "2027-01-01T10:20:19Z"
  derived_from:
    - PJR-1HKX
---

# PJR-EPPQ プロダクト文書の ID の雛形と、索引の型が足りない

## 1. 概要

template の ID がプロジェクト文書の形だけで、プロダクト文書の決まりと食い違う。`bds-index` と `clis-index` は索引の章立てを定めた型が無い

## 2. 入力

- 2026-12-31〜2027-01-01 の full の文書作り（PJR-1HKX）で、実行者と採点が書き残した気づきをまとめたもの。案は実行者の提案で、決まりではない
- `specdojo:bds-rulebook` は 1 ファイル 1 帳票の個別仕様が対象で、全体構成（索引）の章立てや必須項目の型が無い（カタログも `bds-index` に rulebook を宣言していないため、frontmatter は `rulebook: none` とした）。直し方の案: rulebook に索引の節を足すか、`bds-index-rulebook` を用意する。（実行 `T-FULL-DOCS-bds-index-020`）
- `specdojo:bes-rulebook`（「ファイル命名・ID規則」と「本文要件」の導入）と `specdojo:bes-template`（導入）は、BES が業務イベント一覧の行に対応することを前提にしている。本件のように一覧が意図して対象外にしたプロセス領域内部の出来事では、書き方が定まらない。直し方の案: 一覧に対応行がない場合は、対象外とする理由と、混同しやすい一覧の行を導入に書くことを認める。（実行 `T-FULL-DOCS-CRFZ`）
- `specdojo:ccd-mermaid-template` の `frontmatter_template` と rulebook の「ファイル命名・ID規則」は、ID を `&lt;project-id&gt;:ccd-&lt;term&gt;` とする。product の文書は project を付けないため食い違う。product の場合の ID を併記する案。（実行 `T-FULL-DOCS-2TYP`）
- `specdojo:ccd-mermaid-rulebook` の「ファイル命名・ID規則」はプロジェクト成果物の ID（`&lt;project-id&gt;:ccd-&lt;term&gt;`）だけを定め、プロダクト文書（本書は `ccd-sharing`）の ID の扱いがない。直し方の案: プロダクト文書は project を付けない ID とする旨を追記する。（実行 `T-FULL-DOCS-ccd-sharing-070`）
- `specdojo:cdfd-rulebook` の「ファイル命名・ID規則」と「推奨 Frontmatter 項目」は product 成果物の置き場と修飾なしの ID だけを定める。`040-current-state` に置く project 成果物の ID（`prj-0001:cdfd-jibungoto-planet`）の扱いを足すとよい。（実行 `T-FULL-DOCS-WVXH`）
- `specdojo:cdt-template` の `frontmatter_template` の `id` は `_PROJECT_ID_:_LOCAL_ID_` で、`specdojo:cdt-rulebook` の「ファイル命名・ID規則」(プロダクト文書は `cdt-&lt;term&gt;`) と食い違う。案として、template 側にプロダクト文書では project 修飾を付けない旨を示す。（実行 `T-FULL-DOCS-cdt-role-020`）
- `specdojo:clis-rulebook` は `clis-index` を索引用に予約しているが、索引の本文要件が無い（対象はファイル命名・ID 規則と個別仕様の本文構成）。コマンド群の一覧と正本への導線を必須にした索引の章立てを、同じ rulebook に節として足すか、`clis-index-rulebook` を新設する案がある。（実行 `T-FULL-DOCS-clis-index-020`）
- `specdojo:trc-requirements-to-specs-rulebook` の frontmatter（`deliverable_type: project`）および「3. ファイル命名・ID規則」と `specdojo:document-metadata-standard`「2. 共通原則」の整合。rulebook「3. ファイル命名・ID規則」は `out` をプロダクト仕様の置き場に変える運用を認めているが、`deliverable_type: project` が固定されており `specdojo trace specs`（`src/trace/specs-render.ts`）も常に `type: project` を出力するため、プロダクト配下に置いた文書でも `type: project` が必須となり、`specdojo:document-metadata-standard` の「`project` をプロダクト仕様の受け皿にしない」原則と緊張する。直し方の案: 配置先をプロジェクト配下（`controls/generated/traceability/`、`kind: generated`）に統一してプロダクト配置の案内を外すか、プロダクト配下での管理ビュー配置を `specdojo:document-metadata-standard` に例外として明記する。（実行 `T-FULL-DOCS-X9EE`）

## 3. 完了条件

- `ccd-mermaid`・`cdt` などの template が、プロダクト文書とプロジェクト文書の両方の ID を示している。
- `bds-index` と `clis-index` の章立てが型にある。
- カタログの雛形が、索引の文書に使う型を宣言している。
- 型を変えたときは、対応する sample・template・recipe と英訳の要否をそろえて確かめている。全体のテストと検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                       | 担当 | 状態 | メモ |
| --- | -------------------------- | ---- | ---- | ---- |
| 1   | 直す範囲と直し方を決める   | PM   | open | -    |
| 2   | 型と、要るなら道具を直す   | DEV  | open | -    |
| 3   | 今回の文書に当てて確かめる | QE   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
