---
specdojo:
  id: prj-0001:pjr-5mny-cbt-terms
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: BA
  registered_at: "2026-12-14T13:32:39Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-14T13:59:40Z"
  conclusion: "CBT の型の用語を言い換えた: 段の名前を自分の契約のテスト・相手の契約のテストに、列を自分か相手かに、テストダブルを代役（説明つき）に、smoke を導通テスト（smoke テスト、ISTQB の出典）に。ID・ファイル名は不変。型の grade のやり直しは PJR-DXJK の後にまとめて行う"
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

| No  | 作業                                                                              | 担当               | 状態 | メモ                                                                                                                                                             |
| --- | --------------------------------------------------------------------------------- | ------------------ | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 言い換えの対象箇所の洗い出し                                                      | BA                 | done | cli の対象 22 ファイルを grep し、置換の規則（自分の契約・相手の契約・代役・導通テスト）を決めた                                                                 |
| 2   | 20 文書・`dct-test-specs-template.yaml`・`imp-interface` の言い換えと定義の手直し | BA                 | done | 再開の指示に従い一括置換を使わず、cbt-policy の rulebook から文書ごとに編集の道具で直した                                                                        |
| 3   | 改めた章名・H1 を参照する文書の追従                                               | BA                 | done | `deliverables-reference`・`directory-layout-reference`・`pm-orchestrator-playbook-sample`・非推奨の `atc`/`stc` の rulebook 4 本のリンク名を新しい名前に合わせた |
| 4   | 文字数と `status` の確認                                                          | BA                 | done | 空白と表の区切り行を除いた概算で、rulebook・sample はすべて 5,000 字以内（最大は cbt-policy の rulebook で本文約 4,840 字）。`status` は `draft` のまま          |
| 5   | 型の grade の再実行                                                               | オーケストレーター | open | 完了条件のとおり run の後にオーケストレーターが行う。executor は実行しない                                                                                       |

## 5. 対応結果

cli の Contract-Based Testing の型の言い換えを終えた。

- cbt-policy の rulebook: 用語定義に「自分の契約・相手の契約」（出典の保証・前提に当たると明記）、「代役（テストダブル、test double）」（stub・mock・fake と、外部のサービスを毎回のテストで呼べないため使うこと）、「導通テスト（smoke テスト）」（ISTQB の出典と、疎通確認より広いこと）を置いた。段の名前・用語の対応の章・本文を新しい名前に合わせ、章「テストダブルと環境」を「代役と環境」に改めた。段の順序・関門・禁止事項の意味は変えていない。
- cbt-contracts: 列「保証か前提か」を「自分か相手か」に、値を `自分`／`相手` に変えた（rulebook・sample・recipe・template）。template のプレースホルダ `_GUARANTEE_OR_ASSUMPTION_` は `_OWN_OR_COUNTERPART_` に改めた（ほかに参照なし）。
- cbt-consistency: 「前提の行」を「相手の行」、「相手の保証」を「相手が示す約束」と言い換えた。
- cbt-smoke: rulebook・recipe の H1 と sample の H1 を「導通テスト」にし、本文の smoke を導通テストにした。型の ID `cbt-smoke`・ファイル名・`kinuya-smoke`・`tests/smoke/`・取引番号の接頭辞 `smoke-` は変えていない。
- cbt-test-code: 章「テストダブル」を「代役」、「相手に前提とする契約の記録」を「相手の契約の記録」に改め、rulebook・recipe の冒頭と sample の章の冒頭に代役の説明と要る理由を置いた。
- `dct-test-specs-template.yaml`（`cbt-smoke` の `name` を「導通テスト」に）と `imp-interface` の rulebook・sample も合わせた。
- grep の結果: 「自分が保証する契約」「相手に前提とする契約」「保証か前提か」は cli の `docs/ja/specdojo` に残っていない（`generated/` を除く）。「テストダブル」は用語定義・出典と、各型で代役を最初に説明する箇所（`代役（テストダブル）`）だけに残る。非推奨の `itc`・`utc` の型の「テストダブル」は対象外として残した。
- 変えた文書は prettier で整形した。型の grade の再実行は run の後にオーケストレーターが行う。

## 6. 関連ドキュメント

- [[prj-0001:pjr-index]]
