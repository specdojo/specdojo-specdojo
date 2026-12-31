---
specdojo:
  id: prj-0001:xer-t-full-docs-bds-index-020-20261231t213658z-0354e15b
  type: exec-result
  task_id: T-FULL-DOCS-bds-index-020
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-bds-index-020/20261231T213658Z-0354e15b/plan.md
  started_at: "2026-12-31T21:37:14.219Z"
  completed_at: "2026-12-31T22:05:20.238Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/040-user-interface-model/bds-index.md
---

# Edit Result

## 1. 実施内容

- 帳票仕様（全体構成）の下書き `bds-index.md` を作成した。出力物の一覧（利用目的・表示項目の要点・出力の時期・正本への導線）をまとめている。専用の rulebook が無い Ready 一覧・CPM・クリティカルパス・ガントチャートは、本書で要点を定めた。
- 再開前の `lint:fm:changed` の失敗（frontmatter の `rulebook` の欠落）は、`rulebook: none` を足して直した。根拠は、カタログに rulebook の宣言が無いことと、`deliverable-frontmatter.schema.yaml` の「該当がない場合は none」である。
- executor の整形確認（`prettier --check`）は差分なしだった。親 runner が適用した検査（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`）はすべて passed だった。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/040-user-interface-model/bds-index.md`: 帳票仕様（全体構成）の下書きを作成した。概要、読み手と利用目的、出力物の一覧と要点、共通事項、対象範囲などをまとめている。frontmatter は `status: draft`、`rulebook: none` とした。

## 3. 申し送り

- 型の気づき: `specdojo:bds-rulebook` は 1 ファイル 1 帳票の個別仕様が対象で、全体構成（索引）の章立てや必須項目の型が無い（カタログも `bds-index` に rulebook を宣言していないため、frontmatter は `rulebook: none` とした）。直し方の案: rulebook に索引の節を足すか、`bds-index-rulebook` を用意する。
- `bds-progress-report` の「メモ / 将来課題」は、`bds-index` が未作成で `part_of` を接続していないとしている。索引の作成後は、`part_of` の接続、共通事項の索引への移動、この行の解消が要る。対象外の `ready` 文書のため変更していない。担当は BA、承認は人。
- ガントチャートの進捗は分母に `cancelled` を含むため、`cancelled` があると 100% に達しない。そのため予定完了日の後は「遅延」と判定され、残作業の件数にも `cancelled` が入る（`cli:src/exec/schedule/schedule.ts`、`progress.ts`）。下書きには現在の動作を書いた。意図した仕様かは PO と開発担当が確かめ、違う場合は登録簿へ起票する。
- 進捗の割合は `progress_percent`（`done` のみ）と概況の実績進捗（`doing` を 0.5 と数える）の 2 種類がある。下書きには両方を書いた。そろえるかどうかは PO が決める。
- 完了条件の ARC の項目にある PDF・印刷設計について、現在の CLI には PDF・印刷向けの出力が無いと記した（`cli:src` の検索による）。要否は PO が決める。
- カタログの `overview` にある timeline は、`note` に従ってガントチャートの旧称として扱った。全体計画は、ダッシュボードに含まれる epic の表として案内した。
- 適用外の検証: `npx specdojo catalog validate --project prj-0001`（成果物の変更は `cli` の `docs/ja/product/` だけで、`docs/ja/projects/` 配下の自分の変更が無い（runner 管理の実行記録を除く））

## 4. 進め方と型の適用

draft 方式で下書きした。plan では rulebook・recipe・sample・template がいずれも `_MISSING_` で、`depends_on` と `evidence_refs` の指定も無い。表示項目などの要点は、`cli` の実装（`exec/schedule`、`exec/events.ts`、`build`、`register/views.ts`、`dashboard`）から取った。構造を rulebook やガイドが定めている出力物は、参照にとどめた。PDF・印刷向けの出力は、`cli:src` の検索をもとに、現在の CLI には無いと記した。ガントチャートの進捗は現在の動作をそのまま書き、今回の再開で判定と進捗の計算を `progress.ts` と照合した。参照している ID の実在も確かめた。カタログの `overview` にある timeline は、`note` に従ってガントチャートの旧称として扱った。未決事項は、進捗の分母に `cancelled` を含む扱い、2 種類の進捗割合をそろえるか、PDF・印刷出力の要否であり、確認する担当とともに申し送りに残した。
