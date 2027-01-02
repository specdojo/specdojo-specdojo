---
specdojo:
  id: prj-0001:pjr-2f91-fable-review-to-ready
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: epic
  track: doc-ready
  item_status: open
  priority: high
  owner: PM
  registered_at: "2027-01-01T11:48:08Z"
  derived_from:
    - PJR-1HKX
---

# PJR-2F91 下書きの文書を Fable でレビューし、合格したものを ready にする

## 1. 概要

書き手と別の、より強い agent で分野ごとにレビューし、直して見直した後、分野ごとに indie の承認を得て ready にする

## 2. 入力

- 手順（indie の承認、2027-01-01）: 1. 分野ごとに Fable がレビューする（根拠の文書から順に）。2. Opus が指摘を直す。3. Fable が直した所だけを見直し、残れば 1 回だけ繰り返す。4. オーケストレーターが合格の一覧と注意点を渡し、indie が分野ごとに承認する。5. オーケストレーターが ready に上げて検査を流す
- Fable の前に、分かっている問題（PJR-Q4KD の反映、PJR-TTX6・PJR-CW9C・PJR-RGA9）を直しておく
- draft のまま残すもの: 未決の点が残る文書、試していないことを前提にした文書、人の名簿、作業の途中で変わり続ける schedule など
- 対象の下書きは約 250 件（プロダクト 157、プロジェクト 96）。schedule の 50 件は対象にしない
- agent は ready に上げない。上げる操作は indie の承認の後だけに行う

## 3. 範囲（track と domain）

_TODO_: Frontmatter の `track` が担う範囲と対象 domain、対象外の境界を記載する。

## 4. 完了の判断の基準

- 対象の分野の文書が、Fable のレビュー・直し・見直しを終え、`ready` になっているか、`draft` に残す理由が登録簿の項目にある。
- 人が決めることは、代わりに決めず、`PO` の決定として登録簿に残っている。
- `ready` への昇格は、分野ごとに合格の一覧を見せ、`PO` の承認を得てから行っている。

## 5. 子項目

子 todo は `register add --type todo --from <epic-id>` で起票する。現在の一覧と状態は `register build` が生成する epic 別ビューで確認する。

## 6. 対応結果

2027-01-02 の時点の進み具合（完了の判断はまだしていない）。

| 分野                             | 文書 | 状態                                                             | 項目                                                            |
| -------------------------------- | ---: | ---------------------------------------------------------------- | --------------------------------------------------------------- |
| 業務の流れ（4 つに分けて実施）   |   54 | すべて `ready`（indie が 2027-01-01 と 2027-01-02 に分けて承認） | PJR-5MJ5、PJR-BDBK、PJR-FG8N、PJR-E9MD、PJR-M6XM、PJR-50ZM ほか |
| データモデル: 状態とコードの定義 |   10 | 見直しと直しが済んだ。indie の決定を待つ                         | PJR-4CHX、PJR-E29H                                              |
| データモデル: 概念・構造・項目   |   22 | 見直しと、決定の要らない直しが済んだ。indie の決定を待つ         | PJR-QK63、PJR-F32E                                              |

- データモデルは、決定を反映し、Fable が直した所を見直した後に、`ready` の承認を聞く。
- ほかの分野（外部 I/F・設計・非機能・運用など）は、まだ始めていない。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を文書 ID で記載する。
