---
specdojo:
  id: prj-0001:pjr-kv9v-cbt-switchover
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: BA
  registered_at: "2026-12-13T22:18:55Z"
  due_on: "2026-12-17"
  block_reason: "integrate failed: cli: cli: commit failed: git-lock-warning: secret-scan: 0 files, 0 findings; tests/fixtures/d.yaml; Test Files  448 passed / 1 skipped (449); Tests  6704 passed / 5 skipped (6709); i…"
  derived_from:
    - PJR-7GYB
---

# PJR-KV9V 試験の型 13 種類を deprecated にし、参照を Contract-Based Testing の型へ切り替える

## 1. 概要

PJR-7GYB の案 A。13 種類を deprecated にし、成果物カタログの雛形・prj-0001 のカタログ・文書の参照を CBT の 5 種類の型へ切り替える。test-docs generate は変えず注記だけ

## 2. 入力

- PJR-7GYB（2026-12-14、indie 承認）で案 A に決めた。今の型の参照元は 7GYB の背景に挙げたもの
- CBT の 5 種類の型は cli develop にあり、20 文書すべて grade pass（status は draft）

## 3. 完了条件

- cli の今の試験の型 13 種類（tsp-index・utc-index・utc・itc-index・itc・stc-index・stc・etc-index・etc・atc-index・atc・trc-requirements-to-tests・imp-test）の rulebook・sample（recipe・template があればそれも）の `status` が `deprecated` になり、本文の先頭近くに代わりの Contract-Based Testing の型（`specdojo:cbt-policy-rulebook` など）への案内がある。ファイルは消さない。
- cli の成果物カタログの雛形 `docs/ja/specdojo/templates/dct-test-specs-template.yaml` が、CBT の 5 種類の型（cbt-policy・cbt-contracts・cbt-consistency・cbt-smoke・cbt-test-code）で試験の成果物を宣言している。`dct-impact-analysis-template.yaml` の試験の型への参照も新しい型に合っている。
- prj-0001 の `010-deliverables-catalog/dct-test-specs.yaml`・`dct-impact-analysis.yaml` が雛形と同じ形で新しい型に切り替わっている（`dct-kata.yaml` の今の 13 種類の行は、型の管理として残してよい）。
- cli の文書の参照が新しい型に合っている: `deliverables-reference.md`、`document-metadata-standard.md`、`pm-review-viewpoints.yaml`、sac・imp・nfr の sample と `trc-requirements-to-specs-rulebook.md`・`sac-rulebook.md` の参照。今の 13 種類を案内している箇所は新しい型へ置き換え、残す理由があるものは対応結果に書く。
- `command-reference.md` の `test-docs` の章に、生成する文書が deprecated の型に従うことと、新しい型に合わせた作り直しが別の項目で予定されていることが書かれている。`src/test-docs` のコードとテストは変えない。
- prj-0001 の schedule（kata-wave-3・kata-review-all・sch-milestones）は過去の記録のため変えない。
- `npx specdojo catalog validate --project prj-0001` が通る。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）が通る。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
