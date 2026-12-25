---
specdojo:
  id: prj-0001:pjr-y1wb-regrade-fix-samples-rest
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T01:38:20Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T02:05:39Z"
  conclusion: 型と完成例の記録先をプロジェクト登録簿の項目にそろえ、補充の例を販売可能数に改めた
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

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                                   |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------ |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 日英の rulebook・recipe・template・sample を検索し、書き方を `pm-communication-plan-sample` に合わせた |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 41 組（日英 82 ファイル）と翻訳元の記録を直した。実装とテストは変えていない                            |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 整形・翻訳の鮮度・残りの検索を確かめた。全件のテストは親の検証、`docs:build` と採点は統合の後          |

## 5. 対応結果

### 5.1. まとめ

指定の 4 つの完成例と `bps-rulebook`・`bps-recipe` を直した。検索で見つかった同じ種類の残りも直し、合わせて 41 組（日英 82 ファイル）になった。記録の時期・担当・判定の条件、文書の `status`・実装・テスト・保護された設定・`CHANGELOG.md`・非推奨の文書は変えていない。

### 5.2. 直した内容

| 対象                                                                                                                                                                                   | 直した内容                                                                                                                                     |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `cop-index-sample`・`mtp-sample`・`bds-sample`                                                                                                                                         | 課題ログ・決定記録への参照を、元の文の意味に合わせてプロジェクト登録簿の `issue`・`decision` の項目に変えた                                    |
| `sysd-cross-cutting-policy-sample`                                                                                                                                                     | `kinuya-decision-log` を、`kinuya-register` の `decision` の項目にまとめた。同じ表の `change` は、正式な種類の名前 `change-request` にそろえた |
| `bps-rulebook`・`bps-recipe`                                                                                                                                                           | 補充の例を「販売可能数が補充基準（発注点）を下回った」にした。受け取る情報の例も、商品 ID・販売可能数・補充基準にそろえた                      |
| `cdfd-sample`                                                                                                                                                                          | 現在庫と補充基準を比べる記述を、販売可能数と補充基準の比較に直した                                                                             |
| ほかの完成例 8 件（`prj-charter`・`nfr-index`・`nfr-integrity`・`nfr-operations`・`nfr-availability`・`nfr-reliability`・`sysd-index`・`ifx-index`）                                   | 非推奨の決定記録などへの参照を、登録簿の項目に変えた。`ifx-index-sample.yaml` は末尾のコメントだけ                                             |
| ほかの rulebook 23 件（`cop`・`cop-index`・`mtp`・`dmd`・`ifx-index`・`sysd-cross-cutting-policy`・`pm-communication-plan`・`pm-quality-management-plan`・`prj-*` 6 件・`nfr-*` 9 件） | 記録先の説明と例を、登録簿の `issue`・`decision`・`change-request`・`risk` の項目に変えた                                                      |
| ほかの recipe 3 件（`prj-charter`・`prj-assumptions-constraints-dependencies`・`tsd`）                                                                                                 | 同上                                                                                                                                           |

`pm-communication-plan-rulebook` の良い例は、口頭の決定の転記先が課題ログだったため、意味に合わせて `decision` の項目にした。`nfr-availability-rulebook` の良い例の `dec-0003` は、登録簿の項目 ID の形の例 `PJR-A3D1` に変えた。

### 5.3. 検索の範囲と結果

- 範囲: `docs/ja/specdojo` と `docs/en/specdojo` の `rulebooks`・`recipes`・`templates`・`samples`（`generated/` を除く）。
- 語: 課題ログ・課題管理簿・決定記録・決定簿・変更要求ログ・リスク登録簿・`pm-issue-log`・`pm-decision-log`・`kinuya-decision-log`・`dec-*`、現在庫と補充基準の組、英語の対応語。
- 結果: 非推奨のログを記録先にする記述と、現在庫を補充基準と比べる例は、非推奨でない文書に残っていない。検索に出る残りは次のとおりで、変えていない。

| 残り                                                                                                               | 変えない理由                                                                         |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `pjr-index-template`・`dct-project-management-template` と、各ログの template                                      | 登録簿の個票から `register build` が作る表示の定義とリンクで、手で書く記録先ではない |
| `atc-index-sample`・`stc-index-sample`・`tsp-index-sample`・`imp-test-sample`、`dec-*` と各ログの rulebook・sample | 非推奨の文書                                                                         |
| `imp-business-sample`・`imp-data-sample`・`imp-operations-sample`・`imp-interface-sample` の「決定記録 `PJR-…`」   | すでに登録簿の項目 ID を指している                                                   |
| `nfr-availability-sample` の「決定記録はなく」                                                                     | 記録先ではなく、決定がまだ無いという事実                                             |
| 「判断記録」（英語版の decision records）などの一般の語                                                            | 特定の非推奨の文書を指していない                                                     |
| 業務イベントの名前「在庫が補充基準を下回った」                                                                     | `bps-sample`・`bes-index-sample` で使うイベントの名前で、比べる数量の説明ではない    |
| `sysd-index`・`nfr-index` の見出しや一覧の略称 `DEC`                                                               | 固定の見出しで、変えると型の決まりの変更になる                                       |

### 5.4. 検証

- `index stale-translations`: 466 件すべて新しい（古い翻訳 0 件）。
- `prettier --check`（日英の sample・rulebook・recipe の Markdown、`ifx-index-sample.yaml`、`docs/en/translated-from.yaml`）: 通った。
- lint と全件のテストは親の検証で確かめる。

### 5.5. 残課題

- `docs:build` と採点は、統合の後にオーケストレーターが確かめる。
- `sysd-index`・`nfr-index` の略称 `DEC` を改めるかは、型の決まりの変更として別に判断が要る。

### 5.6. CHANGELOG に書く事項

- 区分: Changed
- 文案: 型と完成例で、課題・決定などの記録先を、非推奨の個別のログや決定記録からプロジェクト登録簿の項目（`issue`・`decision`・`change-request`・`risk`）にそろえました。業務プロセス仕様の型の補充の例は、完成例と同じ「販売可能数が補充基準（発注点）を下回った」に改めました。

## 6. 関連ドキュメント

- 残りの記録: [[prj-0001:pjr-h46y-regrade-fix-samples-others]]
