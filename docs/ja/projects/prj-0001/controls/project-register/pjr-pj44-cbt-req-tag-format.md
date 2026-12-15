---
specdojo:
  id: prj-0001:pjr-pj44-cbt-req-tag-format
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
  registered_at: "2026-12-15T09:10:52Z"
  derived_from:
    - PJR-GSEF
---

# PJR-PJ44 要求の tag の書式の正本を cbt-test-code の rulebook へ移す

## 1. 概要

PJR-GSEF の T1。@req の tag の書式と検査の意味の正本を deprecated の trc-requirements-to-tests から cbt-test-code の rulebook へ移し、cbt-consistency と旧型は参照にする

## 2. 入力

- 2026-12-15、indie が PJR-GSEF の案 A と T1 を承認

## 3. 完了条件

- PJR-GSEF の決定（2026-12-15、indie が案 A と T1 を承認）に従い、要求の tag（`@req:<要求文書ID>:<項目ID>`）の書式と検査の意味の正本を、[[specdojo:cbt-test-code-rulebook]] の「テストの名前と契約」の節に移している。文字列の書式と既存の読取の互換は保ち、シナリオの契約のテストだけに付ける。複数の tag、annotation、下位の項目を上位の項目へ対応させる規則も移す。
- [[specdojo:cbt-consistency-rulebook]] は、この検査を関門で使う場所だけを定め、書式は cbt-test-code を参照している。
- deprecated の `trc-requirements-to-tests-rulebook` には旧生成向けの規則を残し、共通の tag の書式は cbt-test-code を参照させている。旧文書全体の生成手順や手動ケースの規則は cbt-test-code に持ち込まない。
- cbt-test-code の recipe・sample・template が rulebook と矛盾しない（触れていれば揃える）。
- `test-docs generate` の実装（`src/test-docs/`）は変えない。コマンドリファレンスの test-docs の注記が tag の書式の正本を指していれば、cbt-test-code に付け替える。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。
- 型の grade の再実行は、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
