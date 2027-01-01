---
specdojo:
  id: prj-0001:pjr-5mj5-fable-review-business-flow-1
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
  registered_at: "2027-01-01T11:48:40Z"
  derived_from:
    - PJR-2F91
---

# PJR-5MJ5 業務の流れ（登録簿・初期化・設定の変更）の 12 文書を Fable でレビューする

## 1. 概要

分野ごとのレビューの最初の試し。関係する 12 文書をまとめて読み、食い違い・誤り・抜けを指摘にする。文書は変えない

## 2. 入力

- 対象: `cdfd-overview`・`cdfd-register`・`cdfd-uc-register`・`cdfd-project-config`・`bps-register-required`・`bps-register-response`・`bps-register-resume-audit`・`bps-init-required`・`bps-init-optional`・`bps-config-change-evaluation`・`bps-config-change-proposal-approval`・`bps-config-change-apply-verify`（specdojo-cli の `docs/ja/product/010-business-specs/`）
- 見る順: 根拠の文書（CDFD）から、それを詳しくする文書（BPS）へ。上位の根拠は prj-0001 のプロジェクト概要・成功基準と受入条件、動きの根拠は specdojo-cli の `src/`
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
