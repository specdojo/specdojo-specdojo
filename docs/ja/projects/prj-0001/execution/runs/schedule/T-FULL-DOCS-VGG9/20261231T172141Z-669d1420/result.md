---
specdojo:
  id: prj-0001:xer-t-full-docs-vgg9-20261231t172141z-669d1420
  type: exec-result
  task_id: T-FULL-DOCS-VGG9
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-VGG9/20261231T172141Z-669d1420/plan.md
  started_at: "2026-12-31T17:21:56.873Z"
  completed_at: "2026-12-31T17:26:20.461Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/bdd-deliverable.yaml
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-deliverable.yaml` を `draft` で新規作成した。エンティティは `deliverable` の 1 件で、キーは `id` である。
- `docs/specdojo/schemas/v1/deliverable-frontmatter.schema.yaml` を `schema_ref` とし、10 項目へ業務注釈を付けた。
- 整形確認と指定 schema に対する検証は通過した。runner の `validate:schema`、`lint:md:changed`、`lint:fm:changed` も通過した。
- 手動照合では、用語 ID が `gl-common` にあり、対象の 10 項目が schema にあり、`type`・`phase`・`status` の列挙が schema の値と一致することを確認した。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-deliverable.yaml`: 業務データ辞書を `draft` で新規作成した。成果物本体の共通メタ情報を表すエンティティ `deliverable`（キーは `id`）を定義し、frontmatter の schema を `schema_ref` として 10 項目に業務注釈を付けた。

## 3. 申し送り

- 未決: 成果物の種類ごとの受入条件と、`ready` にした判断の証跡の残し方は決まっていない。PO が決める（辞書の entity の `description` に `_UNDECIDED_` で記載）。
- `stsd-deliverable` の「未決事項」は `prj-0001:bdd-deliverable` を未作成としたままで、`based_on` も project 修飾 ID で書いている。本辞書の ID はプロダクト文書の規則に合わせて `bdd-deliverable` とした。対象外のため未変更。次の改訂で記述と `based_on` を更新する。
- `cdsd-sharing` の `_TODO_`（成果物の業務データ辞書が未作成）は、本辞書の名称・粒度と照合して更新する必要がある。対象外のため未変更。
- 実装の乖離: `cli:src/catalog/generate.ts` の `fallbackMarkdown` / `fallbackYaml` は、カタログの `rulebook` が未指定か `undecided` のとき `rulebook` を出力しないが、schema と標準では必須である。`fallbackYaml` は標準が必須とする `title` も出力しない。辞書は標準と schema に従った。実装を直すかは登録簿で判断する。
- 実装の乖離の可能性: `deliverable scaffold --force` は既存ファイル全体を上書きするため `status` が `draft` に戻り得る。標準の「生成コマンドは既存ファイルの `status` を書き換えない」との関係を確認する必要がある。
- カタログの `evidence_refs` の `cli:src/deliverable/deliverable.ts` はコマンド登録だけで、共通メタ情報の読込・雛形生成は `cli:src/catalog/generate.ts` にある。`dct-data-model-bdd.yaml` の `bdd-deliverable` の根拠参照を見直す。
- 型の気づき: `specdojo:bdd-rulebook` の「entities の構成」と「schema があるエンティティ」。Frontmatter の schema のように、項目がラッパーキー（`specdojo`）の下にある場合の `schema_ref` のポインタと `physical_name` の対応の書き方が定まっていない。今回は `description` で対応を説明した。直し方の案: `schema_ref` に JSON ポインタ（例: `#/properties/specdojo`）を付けるか、ラッパー配下の項目は `description` で対応を示すと明記する。
- 適用外の検証: `npm run validate:catalog`（executor の変更は `cli` リポジトリのプロダクト成果物 1 件だけで、`docs/ja/projects/` 配下の変更が無い）
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）

## 4. 進め方と型の適用

`bdd-rulebook`、`bdd-sample`、`bdd-template` の正本参照形を適用した（recipe は不要と判断）。根拠は共通と成果物の frontmatter schema、`document-metadata-standard`、`stsd-deliverable`、`gl-common`、`cli:src/catalog/generate.ts`。外部調査による提案値と `_CONTEXT_` の指示は無い。未決事項は、成果物の種類ごとの受入条件と `ready` にした判断の証跡の残し方で、PO が決める（辞書の entity の `description` に `_UNDECIDED_` で記載）。
