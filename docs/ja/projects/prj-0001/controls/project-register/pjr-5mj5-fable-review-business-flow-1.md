---
specdojo:
  id: prj-0001:pjr-5mj5-fable-review-business-flow-1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: QE
  registered_at: "2027-01-01T11:48:40Z"
  derived_from:
    - PJR-2F91
  read_only: true
---

# PJR-5MJ5 業務の流れ（登録簿・初期化・設定の変更）の 12 文書を Fable でレビューする

## 1. 概要

分野ごとのレビューの最初の試し。関係する 12 文書をまとめて読み、食い違い・誤り・抜けを指摘にする。文書は変えない

## 2. 入力

- 対象: `cdfd-overview`・`cdfd-register`・`cdfd-uc-register`・`cdfd-project-config`・`bps-register-required`・`bps-register-response`・`bps-register-resume-audit`・`bps-init-required`・`bps-init-optional`・`bps-config-change-evaluation`・`bps-config-change-proposal-approval`・`bps-config-change-apply-verify`（specdojo-cli の `docs/ja/product/010-business-specs/`）
- 見る順: 根拠の文書（CDFD）から、それを詳しくする文書（BPS）へ。上位の根拠は prj-0001 のプロジェクト概要・成功基準と受入条件、動きの根拠は specdojo-cli の `src/`
- 採点で見つけにくい、文書どうし・実装との食い違いを重く見る。型の書式や言い回しは採点で見ているので、読み手が誤る場合だけ指摘する

## 3. 完了条件

- 12 文書をすべて読み、文書ごとに「合格」「直せば合格」「確定できない」のどれかと、その理由が対応結果に書いてある。
- 指摘は、文書・章・何が誤りか・根拠（相手の文書と章、または `src/` のファイル）・直し方・重さ（重い・軽い）を 1 行にまとめた表で、対応結果に書いてある。根拠を示せない指摘は書いていない。
- 文書どうしの食い違いは、どちらを正しいとするかと、その理由が書いてある。人が決めることは「判断が要る」と分けてある。
- `ready` にした後に困る未決の印が残っていないかが、文書ごとに書いてある。
- 対象の文書と、その `status` は変えていない。

## 4. 作業内容

| No  | 作業                                | 担当 | 状態 | メモ |
| --- | ----------------------------------- | ---- | ---- | ---- |
| 1   | 12 文書と根拠を読み、指摘をまとめる | QE   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
