---
specdojo:
  id: prj-0001:pjr-cbpp-cbt-k03-k05-k06-k09
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: QA
  registered_at: "2026-12-15T10:01:15Z"
  completed_at: "2026-12-15T11:34:09Z"
  conclusion: K-03（policy の環境とデータ、秘密情報・個人情報）、K-05（回帰の範囲）、K-06（任意の章「提出する試験の記録」）、K-09（契約の候補）と、D4（cbt-smoke の置き場に最上位の describe の名前を必須）を CBT の型に足した（cli 2875700、0.18.0 に含む）
  derived_from:
    - PJR-CMZ2
  depends_on:
    - PJR-HGPJ
---

# PJR-CBPP CBT の型に環境とデータ・回帰の範囲・提出する記録・契約の候補を足す（K-03・K-05・K-06・K-09）

## 1. 概要

PJR-CMZ2 の抜けの残りの 4 件を CBT の型に足す

## 2. 入力

- 2026-12-15、indie が PJR-CMZ2 の推奨（K-01〜K-09 を全部採る、K-07 は照合の外を認める、足す順は K-01・K-02 → K-08・K-04・K-07 → 残り）を承認

## 3. 完了条件

- PJR-CMZ2 の対応結果「抜けと足す案」の K-03（導通テスト以外の環境とデータ）、K-05（回帰の範囲）、K-06（提出する試験の記録。任意の章）、K-09（契約の候補の不足）を、その案のとおり Contract-Based Testing の型（cli の `docs/ja/specdojo/{rulebooks,recipes,samples,templates}/cbt-*.md`） に足している。K-06 の材料には PJR-6FRM の派生レポートと K-01 の記録を挙げる。
- recipe・sample・template を同じ変更で揃えている。rulebook・sample は 5,000 字以内を保つ。status は draft のまま。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。
- 型の grade の再実行は、run の後にオーケストレーターが行う。

- PJR-6FRM の D4（2026-12-15 indie 承認）: [[specdojo:cbt-smoke-rulebook]] の「テストの置き場」の列の説明と良い例に、最上位の `describe` の名前を必須と書き足している（sample は既にそうなっている）。

## 4. 作業内容

| No  | 作業                                                                                                                    | 担当 | 状態 | メモ                                                                                                                           |
| --- | ----------------------------------------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------ |
| 1   | K-05（回帰の範囲）・K-06（提出する試験の記録）・K-03 の policy 側を policy の rulebook・sample・template・recipe に足す | QA   | done | 「段と関門」に回帰の契機と絞ったときの記録、「代役と環境」に環境・版・個人情報・秘密情報、任意の章「提出する試験の記録」を追加 |
| 2   | K-03 の test-code 側（DB の製品・版・並列の分離、相手の並列・回数・時間帯の制約）を 4 文書に足す                        | QA   | done | 「代役」「相手の契約の記録」                                                                                                   |
| 3   | K-09（契約の候補）を contracts の rulebook・recipe・template に足す                                                     | QA   | done | sample は正本にない契約を載せないため変えていない                                                                              |
| 4   | PJR-6FRM の D4（smoke の「テストの置き場」に最上位の `describe` の名前を必須）を rulebook・recipe・template に足す      | QA   | done | sample は既に対応済み                                                                                                          |
| 5   | 親の検証（lint など）と型の grade の再実行                                                                              | QA   | open | 親の検証は runner、grade の再実行は run の後にオーケストレーターが行うため、executor は流していない                            |

## 5. 対応結果

cli の `docs/ja/specdojo/{rulebooks,recipes,samples,templates}/cbt-*.md` に次を足した。status は draft のまま。K-01・K-02・K-04・K-07・K-08 はこの worktree に既に入っていたため触れていない。

- K-03: policy「代役と環境」に、環境ごとの実物と代役、版と設定の固定、データの準備・隔離・後始末、個人情報を使わないこと、秘密情報の置き場とログに出さないことを足した。test-code「代役」に DB の製品・版・マイグレーションと並列の分離、「相手の契約の記録」に並列・回数・時間帯の制約を足した。導通テストは smoke のまま。
- K-05: policy「段と関門」に、commit ごとに流さないテストを変更から契約一覧の行を引いて流す契機と、絞ったときに変更要求の個票へ残す外した範囲・理由・広げる条件を足した。`imp-test` の型は戻していない。
- K-06: policy に任意の章「提出する試験の記録」を足した（求める相手・版・材料・確認者と承認者・保管）。材料は CI のレポート、PJR-6FRM の派生レポート、K-01 の人が行うテストの記録。求める相手がいなければ章を置かない。template と sample の章番号を 1 つずつ繰り下げた。
- K-09: contracts の確かめることの候補（rulebook）と recipe・template に、途中の失敗と取り消し、権限の伝播とデータの分離、監査の記録と監視の知らせ、復旧を足した。正本に書かれたものだけを載せる決まりは変えていない。
- D4: smoke の rulebook「道筋の列」と良い例・悪い例、recipe、template に、最上位の `describe` の名前を必須と足した。

申し送り:

- rulebook・sample の 5,000 字以内は、policy・contracts・test-code の rulebook と sample がこの変更の前から超えていたため満たせていない。今回の追加は必要最小限にとどめた。字数の削減は別の項目で扱う。
- contracts の sample には K-09 の行を足していない（sample の正本に約束がないため）。
- prettier と markdownlint は cli の `cbt-*.md` で通した。親の検証と型の grade の再実行は流していない。

## 6. 関連ドキュメント

- 抜けと足す案: [[prj-0001:pjr-cmz2-cbt-gap-analysis|PJR-CMZ2]]
- 範囲が重なる項目: [[prj-0001:pjr-6frm-test-docs-cbt-report-design|PJR-6FRM]]
- CBT の型: [[specdojo:cbt-policy-rulebook]]、[[specdojo:cbt-contracts-rulebook]]、[[specdojo:cbt-smoke-rulebook]]、[[specdojo:cbt-test-code-rulebook]]
