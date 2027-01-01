---
specdojo:
  id: prj-0001:pjr-cw9c-kata-assumption-marker-grading
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  owner: PM
  registered_at: "2027-01-01T10:13:13Z"
  block_reason: "parent validation failed: cli:validate-schema, cli:test-unit"
  derived_from:
    - PJR-1HKX
---

# PJR-CW9C 型は仮置きの印を求めるのに、採点は印が残るだけで重い指摘にする

## 1. 概要

nfr・sac・bac などの型は決まっていない値に印を付けるよう求めるが、採点の観点は印が残るだけで major とする。型どおりに書いた下書きが必ず要修正になるため、どちらに合わせるかを決めてそろえる

## 2. 入力

- 2026-12-31〜2027-01-01 の full の文書作り（PJR-1HKX）で、実行者と採点が書き残した気づきをまとめたもの。案は実行者の提案で、決まりではない
- 文書 `specdojo:bac-rulebook`、箇所『メモ / 将来課題』の記述ガイド。確認・追記作業に `_TODO_` を付けるよう求める一方、採点の `vp-qe-config-validity` は残る `_TODO_` を major にするため、未試行の事実を書くと指摘になる。案: 受入の試行が未実施であることの書き方（ラベルを付けない）を rulebook に定めるか、採点側でメモの章の目印の扱いを定める。（実行 `T-FULL-DOCS-bac-routine-070`）
- `specdojo:imp-data-sample` は「目的と適用範囲」に `_ASSUMPTION_` を残した形を完成例として示しているが、採点の `vp-qe-config-validity` は `_ASSUMPTION_` が残るだけで major とする。直し方の案: sample の前提を「未解決事項」へまとめるか、追跡先のある `_ASSUMPTION_` の扱いを採点の基準に書く。（実行 `T-FULL-DOCS-imp-data-070`）
- 文書の ID は `specdojo:nfr-recipe`、箇所は「決まっていない値」と「仕上げチェック」。暫定の基準に `_ASSUMPTION_` を付けるよう求めるが、成果物の採点の `vp-qe-config-validity` は `_ASSUMPTION_` が残ると major にする。そのため recipe に従った未承認の仮の基準は、承認まで必ず major になる。直し方の案: 決める時機と決める役割が書かれた `_ASSUMPTION_` は note か minor に下げるか、仮の基準の目印の使い方を recipe と採点でそろえる。（実行 `T-FULL-DOCS-AE0S`）
- `specdojo:nfr-recipe` の「決まっていない値」と「仕上げチェック」は根拠のない値に `_ASSUMPTION_` を付けるよう求めるが、採点の `vp-qe-config-validity` は残存を major とする。`PO` の承認前の要件文書は、型に従うと必ず指摘が付く。直し方の案: 承認者と判断時機が書かれた `_ASSUMPTION_` は note に下げる扱いを、採点の観点の側に定める。（実行 `T-FULL-DOCS-RXZF`）
- `specdojo:sac-rulebook` の「メモ / 将来課題」と `specdojo:sac-recipe` は仮置きの明記を求めるが、`_ASSUMPTION_` の扱いを定めていない。そのため、承認待ちの仮置きを残すと採点で major（未解決の目印）になる。直し方の案: 承認待ちの仮置きは `_UNDECIDED_` として「メモ / 将来課題」に寄せると rulebook に書くか、採点側で承認待ちの目印を減点の対象から外す。（実行 `T-FULL-DOCS-888G`）
- rulebook は初期仮説に `_ASSUMPTION_` を付けるよう求める一方、`vp-qe-config-validity` の採点は残った `_ASSUMPTION_` を major とするため、型どおりに書いた `draft` の文書が必ず指摘を受ける。直し方の案: `draft` で未決事項と対応する `_ASSUMPTION_` は major としない扱いを、採点の側で検討する。（実行 `T-FULL-DOCS-HJYH`）

## 3. 完了条件

- 採点の観点（`vp-qe-config-validity` など）が、次の 2 つを区別する。決める人と決める時機が書いてある未決の印（`_UNDECIDED_`・`_ASSUMPTION_`）は「判断待ち」とし、major にしない。書き手が埋めるべき抜け（`_TODO_`、または決める人や時機が書かれていない印）は、今までどおり major とする。
- 「判断待ち」だけが残る文書は、採点の結果でそれと分かる。採点の一覧でも、要修正の文書と見分けられる。
- `ready` に上げてよいかの決まりは、この項目で変えない。今の標準が止めるのは `_CONTEXT_:` の段落だけで、`_UNDECIDED_`・`_ASSUMPTION_` は型ごとの決まりに従う。決める人と決める時機が書いてある印は、`ready` の文書でも「判断待ち」とし、major にしない。
- nfr・sac・bac・imp の型の書き方と、採点の観点の判定が食い違わない。受入の試行をまだ行っていないことの書き方も、型か観点のどちらかに決めてある。
- 印の意味の正本（`specdojo:document-metadata-standard`）と食い違わない。
- 型を変えたときは、対応する sample・template・recipe と英訳をそろえて直してある。
- 変えた動きのテストがある。利用者への影響を `CHANGELOG.md` の `[Unreleased]` に書いてある。採点し直しは、この項目の後にオーケストレーターが行う。全体のテストと検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                     | 担当 | 状態 | メモ |
| --- | ---------------------------------------- | ---- | ---- | ---- |
| 1   | 今の観点・型・検査を読み、判定をそろえる | DEV  | open | -    |
| 2   | 観点・道具・型を直す                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
