---
specdojo:
  id: prj-0001:pjr-p003-kata-finalize-by-orchestrator
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: decided
  priority: medium
  owner: PO
  registered_at: "2026-12-12T15:07:16Z"
  completed_at: "2026-12-12T15:08:13Z"
  conclusion: 4 つの kata の epic の確定の段に限り、grade ＋ オーケストレーターの判断で確定する（Human Finalize 実行標準の例外）
---

# PJR-P003 kata の残りの確定の段を、grade とオーケストレーターの判断で完了する

## 1. 背景

kata の 4 つの epic に残る完成版確定（finalize）を、grade の結果と今の rulebook・done_criteria に照らしたオーケストレーターの判断で完了し、ready に上げる。人の確定を前提とする Human Finalize 実行標準の例外として indie が承認した

## 2. 入力

- indie の判断（2026-12-13）: 案 C（grade ＋ オーケストレーターの判断）で、オーケストレーターが確定の段を完了・close する
- Human Finalize 実行標準は agent の実行を人の確定の代わりにしないと定める。今回はその例外で、範囲は kata-wave-1・kata-wave-3・project-kata・business-specs-kata-2 の確定の段に限る
- 確定は --by specdojo-orchestrator で記録し、どの grade の結果に基づいたかを result に残す。問題があれば ready に上げず todo を起票する。11 月から止まっている claim は解放してからやり直す。cli の変更は feature/kata へ入れる

## 3. 検討した選択肢

| 選択肢 | 内容                                                                                                           | 利点                                                      | 懸念                                                                 |
| ------ | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------- |
| A      | オーケストレーターが本文と done_criteria を 1 件ずつ読んで判断する                                             | 早く始められる                                            | 判断の基準がオーケストレーターの読み方に寄り、件数が多いと抜けやすい |
| B      | schedule のレビューの段を agent で流し直す                                                                     | 仕組みどおりに進む                                        | 済んだ段のやり直しで、確定の判断は残る                               |
| C      | grade を agent で流し、その結果と今の rulebook・done_criteria をオーケストレーターが照らして確定または起票する | 基準が grade でそろい、記録が残る。型の組の確かめにも合う | grade の費用と時間がかかる。人の確定の関門を例外として外す           |

## 4. 決定内容

C を採る。kata-wave-1・kata-wave-3・project-kata・business-specs-kata-2 に残る完成版確定（finalize）の段に限り、オーケストレーターが次の手順で確定する。

- 最後の grade の後に変わった rulebook・sample は grade し直す。変わっていなければ最新の grade を使う。
- grade が rulebook・sample とも `pass` で、result の確認チェックリスト（done_criteria の全項目、未反映の `_CONTEXT_:` が無いこと、検証）を実物で満たせば、確定対象を `ready` に上げ、段を完了する。記録の actor は `specdojo-orchestrator` とし、根拠にした grade の結果を result に残す。
- 満たさなければ `ready` に上げず差し戻し、直す todo を起票する。
- 11 月から止まっている claim は解放してからやり直す。cli の変更は `feature/kata` へ入れる。
- 範囲の外の確定の段は、これまでどおり人が確定する。

- 追記（2026-12-13、indie）: 同じ stsd-task-execution を確定する stsd-pilot（PJR-3APD）の確定の段 1 件も範囲に含める。project-kata の確定の段は 4 件（prj-assumptions-constraints-dependencies・prj-comparison-of-alternatives を含む）とする。止まっていた indie の claim 9 件は indie が解放した。

## 5. 採択理由

- 人が確定の段を進める時間が取れず、kata の epic が 11 月から閉じられない（indie、2026-12-12〜13）。
- レビューの段は済んでおり、足りないのは確定の判断である。grade を基準にすれば判断がそろい、記録も残る。
- 範囲を 4 つの epic に限り、満たさないものは差し戻して todo にするため、誤って `ready` に上げる危険を抑えられる。

## 6. 承認

| 項目     | 内容                                                                  |
| -------- | --------------------------------------------------------------------- |
| 決定者   | indie                                                                 |
| 決定日   | 2026-12-13                                                            |
| 承認方式 | commit（`register close` により `decided` へ遷移）                    |
| 証跡     | オーケストレーターとの対話で、案 C で確定を任せると承認（2026-12-13） |

- 承認方式は `commit` または `PR` を記載する。`PR` の場合は証跡に PR URL と merge SHA を本文テキストで記載する。
- 不可逆・高リスク・framework schema 破壊的変更に該当する決定は `PR` 方式で承認する。

## 7. 影響範囲とフォローアップ

| 項目       | 内容                                                                                        |
| ---------- | ------------------------------------------------------------------------------------------- |
| 影響範囲   | 4 つの epic の確定の段（19 件）と、その確定対象の rulebook・sample（cli の `feature/kata`） |
| 必要な対応 | grade のし直し、確定の段の完了または差し戻しの起票、epic の close の前の確かめ              |
| 追跡先     | PJR-APA2・PJR-ABY4・PJR-960C・PJR-ERR7                                                      |

## 8. 関連ドキュメント

- [[specdojo:exec-human-finalize-standard|Human Finalize 実行標準]]: 今回の例外の元になる規範。
- [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]: `ready` への昇格の規範。
