---
specdojo:
  id: prj-0001:pjr-15bb-opr-index-sample-canonical
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: medium
  owner: PO
  registered_at: "2026-12-15T16:45:02Z"
  derived_from:
    - PJR-4JYK
---

# PJR-15BB 運用手順の共通の見本を opr-index-sample と opr-sample のどちらに一本化するか

## 1. 確認事項

opr-index の rulebook は共通規約の正本を opr-index に置くと定めるが、分冊 7 つは opr-sample を参照している。PJR-4JYK は opr-sample を正本にしたため rulebook と食い違う。一本化の方向を決める

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 背景

- 運用手順の型には、共通の役を持つ見本が 2 つある。`opr-sample`（題は「運用手順」、分冊 7 つが `opr-index` と呼んで参照する）と、`opr-index-sample` である。
- `opr-index` の rulebook は、手順群の入口・共通規約・証跡を `opr-index` に置くと定めている。`opr` の rulebook も `opr-index` を入口とする構成を説明している。
- [[prj-0001:pjr-4jyk-opr-index-sample-consistency|PJR-4JYK]] の executor は、分冊 7 つの参照先に合わせて `opr-sample` を正本に決めた。担当・権限・上限の食い違いは直ったが、grade（run `kata-opr-index-sol-1216`）は、正本の置き場が rulebook と逆だと major で指摘した。オーケストレーターは、完了条件に「どちらか 1 つに決める」と書いたときに rulebook の定めを確かめていなかった。
- 今の内容は cli の develop に入っている（未リリース、未 push）。どの案でも、次の 1 点は合わせて直す: `opr-sample` の復元の完了条件に、在庫数の照合と、復元後の権限の確認がない（grade の major 2 件）。

## 4. 回答候補

| 案  | 内容                                                                                           | 利点                                    | 欠点                                                               |
| --- | ---------------------------------------------------------------------------------------------- | --------------------------------------- | ------------------------------------------------------------------ |
| A   | `opr-index-sample` を正本にし、`opr-sample` の中身を移す。分冊 7 つの参照先を付け替える        | rulebook と一致し、見本の重複がなくなる | 分冊 7 つの参照と、`opr-sample` の扱い（廃止か別の役）の変更が要る |
| B   | `opr-sample` を正本のままにし、`opr-index` の rulebook を変える                                | 分冊を変えずに済む                      | 型の決まりを見本に合わせて変えることになり、利用者にも影響する     |
| C   | 今の形（`opr-sample` が正本、`opr-index-sample` が入口）のまま、違いを文書に注記して受け入れる | 変更が最も少ない                        | rulebook と食い違ったままで、grade の major が残る                 |

オーケストレーターの推奨は A。rulebook の決まりを変えず、利用者が写す見本を 1 つにできるため。

## 5. 回答・結論

_TODO_: 回答または採択した方針を記載する。未回答の場合は `-` とする。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 回答者   | _TODO_ |
| 回答日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は既定で `commit`（`register close` により `decided` へ遷移）を用いる。
- 回答が不可逆・高リスク・framework schema 破壊的変更を伴う場合は `PR` 方式で承認し、証跡に PR URL と merge SHA を記載する。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
