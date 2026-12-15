---
specdojo:
  id: prj-0001:pjr-98j1-imp-data-test-ref
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-15T10:02:17Z"
  completed_at: "2026-12-15T11:12:38Z"
  conclusion: imp-data の rulebook と、grep で見つかった sysd-critical-flows の rulebook・sample・template の旧試験の型への参照を CBT の型へ付け替えた（cli 13049cc）
  derived_from:
    - PJR-CMZ2
---

# PJR-98J1 影響調査（データ）の型に残る旧試験の型への参照を付け替える

## 1. 概要

imp-data の rulebook の位置づけがテストの反映先を deprecated の itc-* にしている参照を CBT の型へ付け替え、ほかの残りも grep で確かめる

## 2. 入力

- 2026-12-15、indie が推奨（小さな todo で直す）を承認

## 3. 完了条件

- [[specdojo:imp-data-rulebook]]（cli の `docs/ja/specdojo/rulebooks/imp-data-rulebook.md`）の「位置づけ」で、テストへの反映先が deprecated の `itc-*` になっている参照を、Contract-Based Testing の契約一覧（[[specdojo:cbt-contracts-rulebook]]）などの今の型へ付け替えている。imp-data の sample・recipe・template にも同じ参照があれば揃える。
- cli の `docs/ja/specdojo/` で、deprecated でない型から旧試験の型（`atc`・`etc`・`itc`・`stc`・`utc` とその index、`tsp-index`・`imp-test`・`trc-requirements-to-tests`）への参照がほかに残っていないかを grep で確かめ、結果を対応結果に書く。残っていれば同じく付け替える。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。

## 4. 作業内容

| No  | 作業                                                             | 担当 | 状態 | メモ                                                     |
| --- | ---------------------------------------------------------------- | ---- | ---- | -------------------------------------------------------- |
| 1   | imp-data の位置づけ・良い例の `itc-*` 参照を契約一覧へ付け替える | DEV  | done | cli の `rulebooks/imp-data-rulebook.md` 2 か所           |
| 2   | cli の `docs/ja/specdojo/` を grep し、ほかの残りを付け替える    | DEV  | done | sysd-critical-flows の rulebook・template・sample を修正 |

## 5. 対応結果

実施内容（変更は cli の `docs/ja/specdojo/`）:

- `rulebooks/imp-data-rulebook.md`: 位置づけの反映先を契約一覧（[[specdojo:cbt-contracts-rulebook]]）に付け替え、備考の良い例 `itc-sales-closing` を `cbt-contracts` に変更。imp-data の sample・recipe・template に旧型の参照はなかった。
- grep で見つけた `rulebooks/sysd-critical-flows-rulebook.md`・`templates/sysd-critical-flows-template.md` の「ITC・ETC」の指定を、契約一覧の内部の契約と外部の契約の区分に付け替えた。
- `samples/sysd-critical-flows-sample.md`: 「ITC・ETC に分ける」の文を契約一覧の区分に変え、検証 ID の `etc-`・`itc-` 接頭辞を外した（`kinuya-cf-01`〜`05`。ほかの文書からの参照なし）。

grep の結果（残したもの）:

- 旧型の rulebook・sample・standard 自身、`defaults/pm-review-viewpoints.yaml` の対象 ID 一覧、`defaults/generated/`: deprecated な型そのものの記述で対象外。
- `templates/dct-impact-analysis-template.yaml`・`dct-test-specs-template.yaml` のコメント: 非推奨になった旨の説明で、参照ではない。
- `references/deliverables-reference.md`: CBT の説明。`references/command-reference.md` の `test-docs` の設定例（`atc-index`・`utc-index`・`trc-requirements-to-tests`）: コマンドの入力例で型の参照ではなく、コマンド仕様の見直しは別件とする。
- `samples/dss-sample.md` の `stc-store-gui`: 本文が「利用先で作る想定 ID」と明記しており、同梱の型を指さない。

残課題: `command-reference.md` の `test-docs` 設定例を CBT に合わせるかは未判断。親の検証（lint など）は runner が流す。

## 6. 関連ドキュメント

- [[specdojo:imp-data-rulebook]]
- [[specdojo:cbt-contracts-rulebook]]
