---
specdojo:
  id: prj-0001:pjr-vd9b-doc-grade-catalog-schedule
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: PM
  registered_at: "2026-12-16T14:53:53Z"
  due_on: null
  derived_from:
    - PJR-C5HG
  commit_type: docs
  commit_scope: schedule
---

# PJR-VD9B ガイドと標準をカタログに載せ、track doc-grade-1216 の schedule で採点と手直しを進める

## 1. 概要

まとまりごとの todo に代えて、文書を 1 件ずつ採点・手直し・再採点できるようにする

## 2. 入力

- 2026-12-16、indie が schedule への組み直しと、採点・手直し・cli の手元の develop への取り込みまでを承認した。push とリリースは含まない
- 使い捨ての複製で、rulebook を not-needed にした guide と standard をカタログに載せ、計画を組めることを確かめた

## 3. 完了条件

- 成果物カタログ `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-framework-docs.yaml`（domain は `framework-docs`）に、cli の `docs/ja/specdojo/` の非推奨でない guide・standard・reference・philosophy を全部載せ、`catalog validate` が通る。`dct-index` に領域を宣言している。`rulebook` は `not-needed` とする。
- 完了条件（`done_criteria`）は、種類ごとの記述標準に沿うこと、実装とほかの正本に食い違わないこと、決まりの意味を変えないことを含む。
- 採点の記録がない文書を全部 grade している。standard と philosophy を先、guide と reference を後にする。
- schedule の track `doc-grade-1216` に、`pass` にならなかった文書と、`pass` でも major が残る文書だけを載せている。段は「指摘を直す（edit）」と「レビューと採点（review）」の 2 つとし、直す側と採点する側の agent を `phase_overrides` で別のモデルにしている。
- 直す段の指示に次がある: blocker と major はすべて直す。指摘は実装と正本に照らし、誤った指摘は直さず理由を書く。決まりの意味を変えないと解けない指摘は直さず「判断が要る指摘」に書く。分量を増やして解かない。ID・ファイル名・`status` と、ほかの文書の本文は変えない。
- 最初の 1 件を流し、採点の指摘が直す段の指示に入ることと、レビューの段で採点の記録が更新されることを確かめてから、残りを流す。
- 決まりの変更が要る指摘と、直しても `pass` にならない文書を 1 つの一覧にして、利用者に示している。
- 手直しは `feature/doc-grade-1216` へ統合し、確かめてから cli の develop へ取り込んでいる。

## 4. 作業内容

| No  | 作業                                        | 担当               | 状態 | メモ |
| --- | ------------------------------------------- | ------------------ | ---- | ---- |
| 1   | カタログを作り、検査を通す                  | オーケストレーター | open | -    |
| 2   | 記録のない文書を grade する                 | オーケストレーター | open | -    |
| 3   | track の計画を作り、1 件で確かめる          | オーケストレーター | open | -    |
| 4   | 残りを流し、差分を読んで develop へ取り込む | オーケストレーター | open | -    |
| 5   | 判断が要る指摘を一覧にして示す              | オーケストレーター | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
