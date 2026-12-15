---
specdojo:
  id: prj-0001:pjr-m6vj-test-docs-cbt-stage1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-15T10:03:32Z"
  derived_from:
    - PJR-6FRM
  depends_on:
    - PJR-HGPJ
---

# PJR-M6VJ test-docs の CBT 向けの派生レポートの段 1（入力の形と読み手）を実装する

## 1. 概要

PJR-6FRM の設計の段 1。新しい設定と旧形式の区別、契約一覧・道筋の表の読み取り、収集一覧と実行の記録の schema を test-docs に実装する

## 2. 入力

- 2026-12-15、indie が PJR-6FRM の D1〜D7 を推奨どおり承認: D1 段 5 の版で非推奨の案内を出し 2 つ以上後のマイナー版で外す・手動ケースは自動で消さない、D2 test-docs collect と stamp を足す、D3 初めは JUnit XML だけで retry 0、D4 cbt-smoke の置き場に最上位の describe 名を必須、D5 通常は CI の既定・リリースの run だけ配置の記録と同じ場所に残す、D6 夜間などは commit ごとのレポートに混ぜない、D7 検査不能は終了コード 2

## 3. 完了条件

- PJR-6FRM の設計（個票の対応結果）の「実装の段」の段 1（入力の形と読み手）を cli の `src/test-docs/` に実装している: 設定の `kind` の振り分け（旧形式と CBT 向けを明示的に区別し、既存の設定を新しい意味で解釈しない）、新しい設定、契約一覧（cbt-contracts）と道筋の表（cbt-smoke）の読み取り、収集一覧と実行の記録の schema、共通部品の切り出し。
- 受入: `cbt-contracts-sample`・`cbt-smoke-sample` の全行を読める。誤った設定と表は、直す場所を示して止まる。旧形式の既存テスト（`tests/src/test-docs/`）が期待値を変えずに通る。設計の受入の例 E2・E9 をテストにしている。
- 検査不能は終了コード 2 とし、旧形式は今の 1 のままにする（D7）。
- PJR-6RTB・PJR-HGPJ で CBT の型に足した要求の母集団（K-08）・人が行うテストの記録（K-01）・照合の外の置き場（K-07）を、設定と schema で表せる形にしている。表せないものは対応結果に書く。
- 新しい形はコマンドリファレンスにまだ載せない（段 5 で載せる）。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
