---
specdojo:
  id: prj-0001:pjr-6m34-cbt-test-code-rulebook
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: BA
  registered_at: "2026-12-13T12:26:01Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-ZQB8
---

# PJR-6M34 Contract-Based Testing の型 cbt-test-code（テストの実装）の rulebook を作る

## 1. 概要

cbt-policy に沿って、テストの実装の型の rulebook を作る。中身: vitest などのテストコードの書き方の決まり（テストの名前と契約の対応、テストダブルの扱い、相手に前提とする契約の記録の更新、レポートの出し方）を決める型。imp-test と各 index の「テストコードの共通規則」を引き継ぐ

## 2. 入力

- PJR-878A の決定と、土台の型 cbt-policy（cli の feature/kata、PJR-94D8 で grade 100）の定義・用語・段・関門に従う。型の ID は cbt-test-code（PJR-1D7Y の executor が選んだもの）
- PJR-1D7Y で、カタログの検査が宣言した rulebook の実在を求めるため、新しい型の rulebook は schedule より先に todo で作ることにした（2026-12-13、オーケストレーター）。sample・recipe・template は後の schedule で作る

## 3. 完了条件

- cli の `docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md` が新しく作られ、ID は `specdojo:cbt-test-code-rulebook`、`status: draft`。frontmatter の `sample` は `specdojo:cbt-test-code-sample`、`recipe`・`template` は `undecided` とする（後の schedule で作る）。
- 中身: vitest などのテストコードの書き方の決まり（テストの名前と契約の対応、テストダブルの扱い、相手に前提とする契約の記録の更新、レポートの出し方）を決める型。imp-test と各 index の「テストコードの共通規則」を引き継ぐ
- cbt-policy の定義・用語・段・関門を言い直さず参照する。出典のない下位の用語を新しく作らない。ケースの一覧を文書に書き写さない。V 字モデルの工程ごとに章を立てない。
- Rulebook 記述標準の章立てに合わせ、記述ガイドに章ごとの判断の基準と良い例・悪い例を書く。今の工程別の型（tsp-index・utc・itc・stc・etc・atc・trc-requirements-to-tests・imp-test）から引き継いだ内容と、引き継がなかった内容とその理由を対応結果に書く。
- grade の数え方（frontmatter と表の区切り行を除き空白を除く）で 5,000 字以内に収まっている。
- `pm-review-viewpoints.yaml` など、新しい rulebook を足すと直す必要のある一覧を直している。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）が通る。
- 型の grade は、run の後にオーケストレーターが流す（executor は行わない）。sample・recipe・template はこの項目では作らない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
