---
specdojo:
  id: prj-0001:pjr-e9md-fable-review-business-flow-4
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: hard
  owner: QE
  registered_at: "2027-01-01T13:46:08Z"
  derived_from:
    - PJR-2F91
---

# PJR-E9MD 業務の流れ（廃止・並行作業・報告・安全の境界）の 13 文書を Fable でレビューする

## 1. 概要

関係する 13 文書をまとめて読み、食い違い・誤り・抜けを指摘にする。文書は変えない

## 2. 入力

- 対象: `cdfd-deprecation`・`bps-deprecation-process`・`bps-deprecation-storage`・`br-deprecation-route-selection`・`bps-parallel-required`・`bps-parallel-isolation-work`・`bps-parallel-sync-integration`・`bps-parallel-main-promotion`・`br-branch-integration-direction`・`bps-reporting-conditional`・`bps-reporting-consistency-delegation`・`bps-reporting-monitoring-detection`・`br-agent-config-safety-boundary`（specdojo-cli の `docs/ja/product/010-business-specs/`）
- 見る順: 根拠の文書（CDFD・業務イベント一覧）から、それを詳しくする文書（BPS・BR）へ。上位の根拠は prj-0001 のプロジェクト概要・成功基準と受入条件、動きの根拠は specdojo-cli の `src/`
- すでに見直しが済んだ 12 文書（PJR-S00J）と、決定（PJR-AE64・PJR-Q4KD）に合わせて見る。済んだ 12 文書の側が誤りだと分かったときは、そう書く
- 採点で見つけにくい、文書どうし・実装との食い違いを重く見る。型の書式や言い回しは採点で見ているので、読み手が誤る場合だけ指摘する

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
