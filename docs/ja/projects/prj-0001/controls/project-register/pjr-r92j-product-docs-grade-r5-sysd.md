---
specdojo:
  id: prj-0001:pjr-r92j-product-docs-grade-r5-sysd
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
  registered_at: "2026-12-21T23:01:02Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-H8HW
---

# PJR-R92J 製品の文書の採点の指摘を直す（agent の設定と方式の 9 件）

## 1. 概要

採点 deliv-r5-1222 の重い指摘を実装と照らして分け、当たっているものを直す（agent の設定・方式設計・agent CLI の更新）

## 2. 入力

- 採点 run-id deliv-r5-1222（2026-12-22、sol と opus の採点者）で needs-work になった文書の直し
- 製品の文書は開発者が使う手順書や設計で、型の観点のうち業務の価値・承認者・ライセンスなどは合わないことがある。合わない指摘は直さず理由を残す

## 3. 完了条件

- 対象（`cli:docs/ja/product/` の下）: `sysd-agent-settings`・`sysd-antigravity-agent-settings`・`sysd-codex-agent-settings`・`sysd-critical-flows`・`sysd-github-copilot-agent-settings`・`sysd-job-execution`・`sysd-opencode-agent-settings`・`sysd-orchestrator-agent-settings`・`opr-agent-cli-update`。
- `sysd-critical-flows` の採点の記録は 11 月の古いもののため、今の本文と実装で確かめる。
- 採点 run-id `deliv-r5-1222` の記録（`project:docs/ja/projects/prj-0001/execution/grade/results/cli/` の各文書の YAML）の重い指摘（major）を 1 件ずつ読み、本文・実装・関係する文書と照らして、次の 3 つに分ける。分けた結果を、文書ごとの表で対応結果に書く。
  - 当たっている（実装や決定済みの項目と食い違う、文書の中で食い違う、必要な事実が欠けている）: 直す。
  - 文書の役割に合わない（開発者が手元で使う手順書に、ライセンス・承認者・業務の価値などを求めるもの）: 直さず、理由を書く。
  - 事実と違う（本文にすでにある、実装と違う）: 直さず、根拠を書く。
- 直すときは実装（`cli:src/`）・設定・決定済みの登録簿の項目を確かめ、根拠の場所を対応結果に書く。判断が要るもの（方針が決まっていないもの）は推測で埋めず、残課題に書く。
- 軽い指摘は、直す箇所の近くで手間なく直せるものだけ直してよい。
- 範囲の外の文書と、保護された設定（`package.json`・agent の定義・`.specdojo/` の設定など）は変えない。直す必要があれば、案を対応結果に書く。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- 整形・lint を流す。全件のテストと `docs:build` は親の検証が流す。報告の validations では、全件のテストを `not_applicable` とし、理由に「親の検証が流す」と書く（`not_run` は runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
