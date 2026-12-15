---
specdojo:
  id: prj-0001:pjr-pj44-cbt-req-tag-format
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-15T09:10:52Z"
  completed_at: "2026-12-15T10:20:40Z"
  conclusion: 要求の tag の書式・付け方・検査の意味の正本を cbt-test-code の rulebook に移し、cbt-consistency と trc-requirements-to-tests は参照に替えた（cli 66f4056）。grade で cbt-test-code の recipe に残った major 2 件は、同じ recipe を直す PJR-HGPJ に移した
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

| No  | 作業                                                                                    | 担当 | 状態 | メモ                                                            |
| --- | --------------------------------------------------------------------------------------- | ---- | ---- | --------------------------------------------------------------- |
| 1   | cbt-test-code の rulebook へ tag の書式・付け方・下位項目・検査の意味を移す             | DEV  | done | 「テストの名前と契約」に追記                                    |
| 2   | cbt-consistency・旧型 trc-requirements-to-tests・コマンドリファレンスを参照へ付け替える | DEV  | done | 旧型の生成手順・手動ケースの規則は残した                        |
| 3   | recipe・sample・template の整合を確かめる                                               | DEV  | done | recipe の 1 文を正本の記述に揃えた。sample・template は矛盾なし |

## 5. 対応結果

- 変更は cli リポジトリの `docs/ja/specdojo/` 配下の rulebook 3 本（cbt-test-code・cbt-consistency・trc-requirements-to-tests）、recipe（cbt-test-code）、コマンドリファレンスの test-docs の注記。`src/test-docs/` は変えていない。
- 旧型の手順 2 にある下位項目の規則は、生成手順の一部として残した。正本は cbt-test-code に移した。
- 親の検証と型の grade の再実行は、runner とオーケストレーターが行う。

## 6. 関連ドキュメント

- [[specdojo:cbt-test-code-rulebook]]
- [[specdojo:cbt-consistency-rulebook]]
- [[specdojo:trc-requirements-to-tests-rulebook]]
