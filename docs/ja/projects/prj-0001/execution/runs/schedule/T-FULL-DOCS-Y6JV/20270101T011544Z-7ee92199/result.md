---
specdojo:
  id: prj-0001:xer-t-full-docs-y6jv-20270101t011544z-7ee92199
  type: exec-result
  task_id: T-FULL-DOCS-Y6JV
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-Y6JV/20270101T011544Z-7ee92199/plan.md
  started_at: "2027-01-01T01:15:57.924Z"
  completed_at: "2027-01-01T03:00:09.838Z"
  agent: carbon-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/bdd-derived-view.yaml
---

# Edit Result

## 1. 実施内容

- 業務データ辞書（派生ビュー・索引）の `bdd-derived-view.yaml` を新規に下書きしました。定義したエンティティは、文書索引、登録簿ビュー、登録簿一覧行、成果物カタログ表示ビューの 4 つです。
- executor のスキーマ検査と Prettier の確認は通過しました。親 runner が適用した Markdown、frontmatter、スキーマの検査も通過し、その他の検査は変更内容に当たらないため非適用です。
- 実装の `doc-index.json` の粒度と `cdsd-sharing` の記載には乖離があります。辞書には実装の動作を書いており、詳細と確認事項は申し送りにあります。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-derived-view.yaml`: 派生ビュー・索引の業務データ辞書を新規に作成し、文書索引、登録簿ビュー、登録簿一覧行、成果物カタログ表示ビューの 4 エンティティと属性を定義しました。

## 3. 申し送り

- 進め方と型の適用: `approach` は draft。先行の試行は上限で中断し対象ファイルが無かったため、`bdd-template` を骨組みに新規作成した。構造は `bdd-rulebook`、粒度と文体は `bdd-sample` と既存の `bdd-deliverable.yaml` を参考にした。recipe は rulebook で not-needed。外部調査、提案値、`_CONTEXT_` の指示はない。
- 根拠にした実装（cli）: `src/docs/index-command.ts`、`src/docs/doc-index.ts`、`docs/specdojo/schemas/v1/doc-index.schema.yaml`、`src/catalog/catalog.ts`、`src/catalog/build.ts`、`src/catalog/build-render.ts`、`src/catalog/types.ts`。登録簿ビューは `evidence_refs` に無いが、対象の overview に含まれるため `src/register/views.ts`、`core.ts`、`item.ts`、`derivation.ts`、`inbox.ts` を読んだ。カタログの `evidence_refs` に `cli:src/register/views.ts` を足すことを提案する。
- 範囲の判断: YAML の閲覧ページ、ダッシュボードやガントチャート、`dct-index.md` は辞書に含めていない。実行状態と計画情報は `bdd-exec-state` が扱う。PO がデータスコープとエンティティ境界を確認する。
- `enum` の許容値: 登録簿一覧行の処理状態、分類、優先度は、二重管理を避けて `bdd-register-entry`、`stsd-register-entry`、`cdt-register-type` を参照し、列挙していない。review でこの扱いを確認する。
- 乖離: `cdsd-sharing` は成果物索引の粒度を「プロジェクト×生成時点」とするが、実装の `doc-index.json` は走査先全体（既定は `docs`）と SpecDojo の型をまとめた 1 ファイルで、project ごとではない。辞書には実装の動作を書いた。`cdsd-sharing` の担当者が粒度の表記を確認する。
- `cdsd-sharing` の確認事項にある「業務データ辞書が未作成」の `_TODO_` のうち `bdd-derived-view` 分は、名称と粒度を照合して更新できる。`cdsd-sharing` はカタログ表示ビューをデータストアの管理単位に含めないが、本辞書は overview に従ってエンティティとして定義した。後続の `ccd-sharing` で扱いをそろえる。
- 用語の照合: 全 `related_terms`（`tm-derived-view`、`tm-register`、`tm-deliverable-catalog`、`tm-deliverable`）は `gl-common.yaml` の用語を指す想定で付けた。`tm-deliverable` の定義行は個別には開いていないため、親の glossary 参照検査の結果で確認する。
- 型の気づき: `specdojo:bdd-rulebook` の本文要件で `key_fields` は必須だが、生成物のように自然なキーを持たない単位や、`schema_ref` の先が map（キーと値）の場合に、注釈項目と正本の項目の対応の書き方が無い。今回は ID と配置先を項目名にして、description で map との対応を説明した。直し方の案: rulebook の「スキーマ・実装参照と選定基準」に、map を参照するときの書き方と、キーの無い単位の扱いを足す。
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T02:54:11.569Z に再開

## 4. 進め方と型の適用

`draft` で進めました。`bdd-template` を骨組みにし、構造は `bdd-rulebook`、粒度と文体は `bdd-sample` と既存の `bdd-deliverable.yaml` を参考にしました。recipe は rulebook の定めにより不要です。事実は cli の索引、カタログ、登録簿ビューの実装と `doc-index.schema.yaml` を根拠にしました。外部調査、提案値、反映した `_CONTEXT_` の指示はありません。登録簿の処理状態、分類、優先度の許容値は列挙せず、正本の文書を参照しています。辞書に含めなかった範囲、実装との乖離、参照先の確認事項は申し送りのとおりです。
