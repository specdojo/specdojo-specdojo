---
specdojo:
  id: prj-0001:pjr-y1wb-regrade-fix-samples-rest
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T01:38:20Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-H46Y
  commit_type: docs
  commit_scope: kata
---

# PJR-Y1WB 完成例に残る非推奨の記録先と、業務プロセスの型の例を直す

## 1. 概要

完成例の直しで範囲外に残った、非推奨の課題ログ・決定記録への参照と、補充の例の数量の食い違いをそろえる

## 2. 入力

- 方針の判断が要らない直しは、オーケストレーターの判断で起票して進める。変更は `cli` の feature ブランチに入れる
- PJR-H46Y で、課題・決定の記録先をプロジェクト登録簿の項目に改め、補充の判断に使う数量を販売可能数にそろえた。範囲外の 4 文書と、`bps-rulebook`・`bps-recipe` の例が前のまま残る

## 3. 完了条件

- `cop-index-sample`・`mtp-sample`・`bds-sample`・`sysd-cross-cutting-policy-sample` の、非推奨の個別のログ（課題ログ・決定記録・`kinuya-decision-log`）への参照が、プロジェクト登録簿の `issue`・`decision` の項目に変わっている。書き方は、同じ直しを済ませた `pm-communication-plan-sample` に合わせる。非推奨の文書そのものは変えない。
- 登録簿の項目の種類は、元の文の意味（課題か決定か）と合っている。記録の時期・担当・判定の条件は変えない。
- `bps-rulebook` と `bps-recipe` の補充の例が、完成例（`bps-sample`・`br-sample`・`gl-sample`）と同じ「販売可能数が補充基準（発注点）を下回った」になっている。型の決まり自体は変えない。
- 同じ種類の残りが、非推奨でない rulebook・recipe・template・sample に無いことを検索で確かめ、検索の範囲と結果を対応結果に書く。見つかった同じ種類の残りは、この項目で直す。
- `docs/en` の同じ箇所も直し、`index stale-translations` で古い翻訳が 0 件になる。
- 文書の `status`・実装・保護された設定・`CHANGELOG.md` は変えない。対応結果の「CHANGELOG に書く事項」の小節に、区分と文案を書く。
- 変えた範囲の整形・lint が通る。全件のテストは親の検証で、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 残りの記録: [[prj-0001:pjr-h46y-regrade-fix-samples-others]]
