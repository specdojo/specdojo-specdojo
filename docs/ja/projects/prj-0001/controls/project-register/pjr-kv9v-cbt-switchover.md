---
specdojo:
  id: prj-0001:pjr-kv9v-cbt-switchover
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: BA
  registered_at: "2026-12-13T22:18:55Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-13T23:06:26Z"
  conclusion: 13 種類（rulebook・sample の 26 ファイル）を deprecated にし CBT への案内を入れ、カタログの雛形・prj-0001 のカタログ・文書の参照を CBT の 5 種類へ切り替えた。test-docs は注記だけ。pm-review-viewpoints・nfr の sample の stc 参照・tag の書式の正本は理由つきで残し、残課題は別項目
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

| No  | 作業                                                                                                               | 担当   | 状態 | メモ                                                                                         |
| --- | ------------------------------------------------------------------------------------------------------------------ | ------ | ---- | -------------------------------------------------------------------------------------------- |
| 1   | 13 種類の rulebook・sample を `deprecated` にし、冒頭に後継の CBT の型への案内を書く                               | BA     | done | 26 ファイル。recipe・template は 13 種類とも無い。ファイルは消していない                     |
| 2   | 雛形 `dct-test-specs-template.yaml` を CBT の 5 種類に、`dct-impact-analysis-template.yaml` から `imp-test` を外す | BA     | done | テストへの影響は `cbt-contracts` の行とテストの見直しとして扱う                              |
| 3   | prj-0001 の `dct-test-specs.yaml`・`dct-impact-analysis.yaml` を雛形と同じ形に切り替える                           | BA     | done | `trc-requirements-to-specs` は試験の型ではないため残した                                     |
| 4   | cli の文書の参照を新しい型へ切り替える                                                                             | BA     | done | 残したものは対応結果に書いた                                                                 |
| 5   | `command-reference.md` の `test-docs` の章に注記を足す                                                             | BA     | done | `src/test-docs` のコードとテストは変えていない                                               |
| 6   | `npx specdojo catalog validate --project prj-0001` を通す                                                          | BA     | done | 全カタログ OK（警告は未作成の文書の `based_on` だけ）                                        |
| 7   | 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）                                        | runner | open | executor の sandbox では流さない決まりのため、親の runner が流す。結果は result の検証に載る |

## 5. 対応結果

PJR-7GYB の案 A に沿って、試験の型 13 種類を `deprecated` にし、参照を Contract-Based Testing（CBT）の 5 種類の型へ切り替えた。`src/test-docs` のコードとテスト、prj-0001 の schedule（kata-wave-3・kata-review-all・sch-milestones）は変えていない。

実施内容と変更したファイル:

- deprecated 化（cli）: `rulebooks/` と `samples/` の `tsp-index`・`utc-index`・`utc`・`itc-index`・`itc`・`stc-index`・`stc`・`etc-index`・`etc`・`atc-index`・`atc`・`trc-requirements-to-tests`・`imp-test` の 26 ファイル。`status` を `deprecated` にし、rulebook は英語の副題の後、sample は H1 の後に、非推奨の理由（0.18.0 から）・後継の型・ファイルを残す理由を書いた。後継の対応は PJR-878A の移り先の表に従った（`tsp-index` → `cbt-policy`、各 index → `cbt-policy`・`cbt-contracts`（stc・atc の index は `cbt-smoke` も）、`utc`・`itc`・`etc` → `cbt-contracts`・`cbt-test-code`、`stc`・`atc` → `cbt-contracts`・`cbt-smoke`、`trc-requirements-to-tests` → `cbt-consistency`、`imp-test` → `cbt-contracts`・`cbt-test-code`）。
- カタログの雛形（cli）: `dct-test-specs-template.yaml` を CBT の 5 種類の成果物（`depends_on` は `cbt-policy` → `cbt-contracts` → 残り 3 種類）で書き直した。`dct-impact-analysis-template.yaml` から `imp-test` を外し、`imp-business` の QE の完了条件を「見直す契約一覧（cbt-contracts）の行とテスト」にした。
- prj-0001 のカタログ: `dct-test-specs.yaml` を雛形と同じ 5 種類にし、`trc-requirements-to-specs` のトレーサビリティの群だけを残した。`dct-impact-analysis.yaml` から `imp-test` を外し、共有の完了条件の QE の文を雛形に合わせた。
- cli の文書: `deliverables-reference.md`（テストの章を CBT の 5 行に、影響調査から `imp-test` の行を外す）、`document-metadata-standard.md`（`relations` の例と影響追跡の「テスト仕様・受入条件」）、`id-and-file-naming-standard.md`（prefix の表を `cbt-` 1 行に）、`directory-layout-reference.md`（`080-test-specs` と `050-impact-analysis` の木）、`sac-rulebook.md`・`trc-requirements-to-specs-rulebook.md`・`imp-interface-rulebook.md`・`imp-operations-rulebook.md`、`sac-sample.md`・`nfr-performance-sample.md`・`nfr-usability-sample.md`・`imp-business-sample.md`・`imp-data-sample.md`・`imp-interface-sample.md`・`pm-orchestrator-playbook-sample.md`、`civic-tech-starter-guide.md`、`test-document-scope-standard.md`（冒頭に、本標準が非推奨の 13 種類の書き分けであることと CBT の案内を足した）、`CHANGELOG.md`（Unreleased の「非推奨」）、docs-site のメニュー `packages/docs-site/.vitepress/sidebar-kata-config.ts`（テストの群を CBT の 5 種類に、`imp-test`・`trc-requirements-to-tests` とその表示名を外した。非推奨の型はメニューの組み立てが自動で外す）。
- `command-reference.md` の `test-docs` の章: 生成する文書が従う rulebook が非推奨になったこと、`test-docs generate`（experimental）は今の形のまま残すこと、新しい型に合わせた作り直しは別の項目で予定していることを書いた。

残したもの（理由）:

- `pm-review-viewpoints.yaml` の 13 種類の rulebook ID: 観点の `document_kinds` の判断漏れの検査（PJR-VJP8、`viewpoint-document-kinds-check`）が `rulebooks/` のすべての rulebook を include・exclude・`confirmed_default` のどれかに載せることを求め、非推奨の `cld-rulebook` も載っているため。CBT の 5 種類は既に載っており、変更は要らなかった。
- `trc-requirements-to-tests-rulebook` への参照（`cbt-test-code-rulebook`・`cbt-consistency-rulebook`・`cbt-test-code-recipe`）: 要求の ID の tag の書式（`@req:<要求文書ID>:<項目ID>`）の正本がこの rulebook にあり、`test-docs generate` も同じ書式を読むため。CBT の型は grade pass 済みのため本タスクでは変えず、非推奨の rulebook の冒頭にその旨を書いた。
- nfr の sample の `stc-*` の ID（`nfr-index-sample`・`nfr-reliability-sample`・`nfr-availability-sample`・`nfr-integrity-sample`・`nfr-security-safety-sample`）と「総合テスト」などの工程の言葉: nfr の各 rulebook（`nfr-index-rulebook` の章名「関連ドキュメント導線（SAC/STC/OPD/OPR/DEC）」など）が検証先を `sac-*` / `stc-*` と定めており、sample だけを変えると rulebook と食い違うため。廃止された sample への wikilink（`stc-sample`・`tsp-index-sample`）は新しい型へ付け替えた。工程の言葉は `cbt-policy-rulebook` の「用語の対応」で言い換えられる。
- prj-0001 の `sch-strategy-kata-slim-2.yaml`・`sch-track-kata-slim-2.yaml`: `dct-test-specs.yaml` と `dct-impact-analysis.yaml` から外した `local_id`（`tsp-index`・`utc-catalog`・`imp-test` など）を `scope` に持つ。kata-slim（PJR-MNM5）は done の過去の記録のため変えていない。この strategy から track を作り直すと「local_id was not found in the catalog」で止まる。

残課題:

- `nfr-*-rulebook` の検証先 `stc-*` を CBT の契約一覧（`cbt-contracts`）へ切り替えるかを、別の項目で決める（nfr の 8 種類の rulebook と sample に及ぶ）。
- `test-document-scope-standard` を非推奨にするか、CBT の型の書き分けに書き直すかを決める（参照元は非推奨の `tsp-index-rulebook` と docs-site のメニューだけ）。
- tag の書式の正本を `trc-requirements-to-tests-rulebook` から CBT の型（`cbt-test-code` など）へ移すかを、`test-docs generate` の作り直しの項目で合わせて決める。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-7gyb-cbt-switchover|PJR-7GYB]]（案 A の決定）、[[prj-0001:pjr-878a-contract-based-testing-kata|PJR-878A]]（新しい型の移り先）、[[prj-0001:pjr-zqb8-contract-based-testing-kata|PJR-ZQB8]]（epic）
- 影響先: [[specdojo:cbt-policy-rulebook|テスト方針（Contract-Based Testing）作成ルール]]、[[specdojo:deliverables-reference|成果物リファレンス]]、[[specdojo:dct-test-specs-template|成果物カタログ（テスト）の雛形]]、[[prj-0001:dct-test-specs|prj-0001 の成果物カタログ（テスト）]]、[[prj-0001:dct-impact-analysis|prj-0001 の成果物カタログ（影響調査）]]
