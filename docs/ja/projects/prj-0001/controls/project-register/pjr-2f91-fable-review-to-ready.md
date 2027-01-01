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

- _TODO_: 子項目と schedule を確認して、人が完了を判断できる基準を記載する。

## 5. 子項目

子 todo は `register add --type todo --from <epic-id>` で起票する。現在の一覧と状態は `register build` が生成する epic 別ビューで確認する。

## 6. 対応結果

_TODO_: 完了を判断した根拠と残課題を記載する。未完了の場合は `-` とする。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を文書 ID で記載する。
