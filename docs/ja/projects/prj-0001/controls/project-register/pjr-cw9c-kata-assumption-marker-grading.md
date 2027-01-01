---
specdojo:
  id: prj-0001:pjr-cw9c-kata-assumption-marker-grading
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: PM
  registered_at: "2027-01-01T10:13:13Z"
  completed_at: "2027-01-01T16:58:10Z"
  conclusion: 採点で、判断待ちの印と書き手の抜けを分け、型の書き方をそろえた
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

| No  | 作業                                     | 担当 | 状態 | メモ                                                 |
| --- | ---------------------------------------- | ---- | ---- | ---------------------------------------------------- |
| 1   | 今の観点・型・検査を読み、判定をそろえる | DEV  | done | 決める人と決める時機の有無で、判断待ちと抜けを分ける |
| 2   | 観点・道具・型を直す                     | DEV  | done | 印の正本・観点・採点の検査と表示・型・英訳を直した   |

## 5. 対応結果

### 5.1. 決めた扱い

- 決める人と決める時機が書いてある `_UNDECIDED_`・`_ASSUMPTION_` は判断待ちとし、採点の指摘にしない。`_TODO_` と、どちらかが書かれていない印は major とする。
- 添える場所は、印と同じ段落・項目・表の行、章の中の共通の 1 文、同じ要件 ID を挙げた未決事項の行のどれかとする。書き方の正本は [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]] の「文脈の目印」に置いた。
- 受入の試行をまだ行っていないことは、印を付けず普通の文で書く。bac と sac の rulebook に定めた。
- `ready` に上げてよいかの決まりは変えていない。採点の扱いは `draft` でも `ready` でも同じで、判断待ちは `pending_decisions` に残し、`_TODO_` と、決める人か時機の無い印は major とする。

### 5.2. 成果物

- 採点: 判断待ちを grade result の `pending_decisions` に残し、`grade run`・`grade list` の出力、dashboard、review plan に示す。
- 観点: `vp-qe-config-validity` の確認内容を同じ判定に書き換えた。
- 型: nfr・sac・bac・imp の rulebook・recipe・template・sample を直し、英訳がある文書は英訳もそろえた。
- テスト: プロダクトリポジトリの `tests/src/grade/pending-markers.test.ts` と `tests/src/grade/pending-decisions.test.ts` を足した。

### 5.3. 残課題

- 採点し直しは、統合の後にオーケストレーターが行う。
- 今までの検査が見ていなかった、決める人か決める時機の無い `_UNDECIDED_` は、次の採点から major になる。
- nfr・sac・bac・imp 以外の型の sample には、決める人と決める時機の書き方をまだ反映していない。

### 5.9. 確かめと取り込み（specdojo-orchestrator、2027-01-02）

- 判定の処理を 8 か所で 1 つずつ壊すと、対応するテストが落ちた。
- 途中で `ready` の一律の禁止が足されていたため、完了条件に「決まりを変えない」と明記して取り除かせ、残っていないことを差分で確かめた。禁止を設けるかは indie に聞く。
- 採点し直しは、次に採点する機会に行う。決める人か時機の無い `_UNDECIDED_` は、そのとき major になる。
- 統合ブランチに `develop` を取り込んで全テスト 12,634 件・型・lint の合格を確かめ、cli の `develop`（`024fad9d`）へ取り込んだ（GitHub へは未送信）。

## 6. 関連ドキュメント

- 印の正本: [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]
- 採点の観点: [[specdojo:pm-review-viewpoints|共通レビュー観点]]
- 採点の動き: [[specdojo:command-reference-grade|grade のコマンドリファレンス]]
- 直した型: [[specdojo:nfr-recipe|nfr の recipe]]、[[specdojo:sac-rulebook|sac の rulebook]]、[[specdojo:bac-rulebook|bac の rulebook]]、[[specdojo:imp-business-rulebook|imp-business の rulebook]]
- 利用者への影響: プロダクトリポジトリの `CHANGELOG.md` の `[Unreleased]`
