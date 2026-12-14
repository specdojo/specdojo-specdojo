---
specdojo:
  id: prj-0001:pjr-5mny-cbt-terms
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: BA
  registered_at: "2026-12-14T13:32:39Z"
  due_on: "2026-12-17"
  block_reason: "executor reported incomplete: cli の成果物は未変更。executor では sed・perl・node による一括置換が承認待ちで実行できず、数百箇所の手作業は文書間の食い違いを招くため中断した。個票の作業内容・対応結果に置換の規則と残作業を記録した。"
  derived_from:
    - PJR-ZQB8
---

# PJR-5MNY Contract-Based Testing の型の用語を言い換える（自分の契約・相手の契約、代役、導通テスト）

## 1. 概要

利用者の指摘で、段の名前を「自分の契約のテスト／相手の契約のテスト」に、テストダブルを「代役（テストダブル）」と説明つきに、smoke を「導通テスト（smoke テスト）」に言い換える

## 2. 入力

- 利用者の指摘（2026-12-14、indie）: 「相手に前提とする契約のテスト」が日本語として分かりにくい。テストダブルがいきなり出てきて意味が分からない。smoke は導通テストとした方がよい
- 利用者は 2026-12-14 にオーケストレーターの推奨の案（自分の契約・相手の契約、代役を主な言葉にして説明を足す、導通テストを本文の名前にし ISTQB の smoke テストを出典に残す、ID は変えない）を承認した

## 3. 完了条件

- 段の名前を言い換えている: 「自分が保証する契約のテスト」→「自分の契約のテスト」、「相手に前提とする契約のテスト」→「相手の契約のテスト」。cbt-policy の用語定義に「自分の契約: 自分たちが作る部品が相手に約束すること」「相手の契約: 外部のサービスや製品が自分たちに約束していること。自分たちはそれを当てにして作るので、そのとおりに応えるかを確かめる」の趣旨の定義がある。保証（guarantee）・前提（assumption）は用語定義で出典とともに説明するだけにし、本文の段の名前には使わない。
- 契約一覧の列「保証か前提か」を「自分か相手か」に、値を「自分」「相手」に変えている（rulebook・sample・recipe・template の全部）。
- 本文の主な言葉を「代役」にし、cbt-policy の用語定義と各型で最初に出る箇所に「代役（テストダブル）: テストで本物の相手の代わりに使う偽物。決まった応答を返す stub、呼ばれ方を記録する mock、簡単な作りの fake などがある」の趣旨の説明と、なぜ要るか（外部のサービスを毎回のテストで呼べないため）がある。「テストダブル」の語は用語定義と出典の箇所に限り、本文で「代役」と混在させない。
- smoke を本文で「導通テスト」と呼んでいる。cbt-policy の用語定義に「導通テスト（smoke テスト）: 配置した環境で、主な業務の道筋が最初から最後まで通るかを短い時間で確かめる」の趣旨の定義と ISTQB の出典があり、つながるかだけを見る疎通確認より広いことが書かれている。cbt-smoke の 4 文書の H1 などの表示の名前も「導通テスト」にする。型の ID（`cbt-smoke`）とファイル名は変えない。
- 用語の対応（工程の名前との対応）の章が新しい名前に合っている。
- 対象は cli の `docs/ja/specdojo/{rulebooks,samples,recipes,templates}/cbt-*.md` の 20 文書、`dct-test-specs-template.yaml`、ほかに同じ言葉を使う `imp-interface` の rulebook・sample。言い換え以外の中身は変えない。
- cbt-policy の決まり（段の順序・関門・禁止事項）の意味を変えていない。rulebook と sample が grade の数え方で 5,000 字以内。`status` は `draft` のまま。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）が通る。
- 型の grade の再実行は、run の後にオーケストレーターが行う（executor は行わない）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
