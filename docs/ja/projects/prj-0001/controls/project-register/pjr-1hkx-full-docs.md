---
specdojo:
  id: prj-0001:pjr-1hkx-full-docs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: epic
  track: full-docs
  domains:
    - current-state
    - impact-analysis
    - migration-planning
    - project-definition
    - project-management
    - data-flow
    - data-model
    - business-model
    - user-interface-model
    - system-functions
    - glossary
    - external-interface-specs
    - architecture
    - system-design
    - non-functional-requirements
    - business-acceptance-criteria
    - system-acceptance-criteria
    - test-specs
    - operations
  item_status: open
  priority: high
  owner: PM
  registered_at: "2026-12-31T15:58:02Z"
---

# PJR-1HKX プロジェクト文書とプロダクト文書を full で作り、作成済みの文書を採点して直す

## 1. 概要

カタログにあってまだ無い約 78 件を型から作り、作成済みの 125 件を grade で評価して必要な文書を直す。型（Kata）の確認を兼ねる。schedule で claude 4：codex 1：agy 1 の割合で並列に実行する

## 2. 入力

- 利用者の依頼（2027-01-01、indie）: 型の確認も兼ねて、cli と prj-0001 のプロジェクト文書・プロダクト文書を full で作る。epic を作り、schedule で claude 4：codex 1：agy 1 の割合で並列に実行する
- 利用者の依頼（2027-01-01、indie）: 作成済みの文書も grade で評価し、必要に応じて直すように schedule を組む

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
