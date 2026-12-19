---
specdojo:
  id: prj-0001:pjr-5xxe-orchestrator-onboarding
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: epic
  track: orchestrator-onboarding
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-18T12:58:56Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-19T04:27:46Z"
  conclusion: init はオーケストレーターの設定だけを聞き、起動したオーケストレーターが brief で段階を判別して次の一手を勧める形になった。子 5 件（EVNR・MENW・EW25・847G・2QDY）はすべて済み。
---

# PJR-5XXE オーケストレーター起動時のオンボーディングを改善する

## 1. 概要

init はオーケストレーターの設定だけにし、起動したオーケストレーターがプロジェクトの段階（未設定・ブランチなし・登録簿が空・運用中）を判別して、次の一手を提案する形にする。0.19.0 に入れる。

## 2. 入力

- 2026-12-18、indie が、オンボーディングが非常に重要であり、init ではオーケストレーターの agent だけを決め、残りはオーケストレーターを起動して設定する形と、プロジェクトの状態を判別して起動時に次の一手を提案する形への改善を提案した。
- 版の計画（indie、2026-12-18）: 0.19.0 に含める。期限は 12/24。init は stable のため、動きを変えるのは版を上げる 0.19.0 で行う。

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
