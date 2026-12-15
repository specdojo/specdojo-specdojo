---
specdojo:
  id: prj-0001:pjr-6frm-test-docs-cbt-report-design
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-15T09:11:27Z"
  block_reason: "executor reported incomplete: PJR-6FRM の設計（設定、表の読み方、収集一覧、版のそろえ方、照合と診断、出力、`--check`、再利用部品、実装の 5 段、受入の例 10 件、利用者の判断 7 件）を個票に書き終えた。vitest の試行で `cli` の worktree にできた `.vitest/` と `tmp/cbt-probe/` を、削除コマンド…"
  derived_from:
    - PJR-GSEF
---

# PJR-6FRM test-docs の Contract-Based Testing 向けの派生レポートを設計する

## 1. 概要

PJR-GSEF の案 A。契約一覧・導通テストの表とテストの収集一覧・実行レポートを突き合わせる CI の派生レポートの設計と、実装の段の分け方を個票に書く

## 2. 入力

- 2026-12-15、indie が PJR-GSEF の案 A と T1 を承認

## 3. 完了条件

- PJR-GSEF の決定（2026-12-15、indie が案 A を承認）の設計を、個票の対応結果に書いている。`test-docs` に、人が書く cbt-contracts の契約一覧・cbt-smoke の道筋の表と、テストの収集一覧・実行レポートを突き合わせた CI の派生レポート（JSON と Markdown）を作る機能を足す設計である。
- 設計に含めるもの: 設定の新しい形と旧形式の区別（既存の設定を新しい意味で解釈しない）、契約・道筋の Markdown の読み方、テストの収集一覧の形式と取得方法（vitest など、対応する道具と取れないときの扱い）、段・環境・run・コードの版のそろえ方、照合の失敗の条件、出力の形と保存先、`--check` の意味、再利用する既存の部品（`reports.ts`・`requirements.ts`・`tags.ts`）。PJR-GSEF の対応結果の「案 A の出力の形と検査の境界」を出発点にする。
- 実装を段に分けた案（それぞれの完了条件の案と、受入の例）を書いている。受入の例は、導通テストの別照合、同じ正本の複数行、要求 tag の誤り、母集団の外、収集漏れ、結果なし、再実行・複数環境、旧形式の互換、再生成の安定性を含む。
- 利用者が決めることを `_UNDECIDED_` で分けて挙げている（旧形式を終える版と告知を含む）。
- この run ではファイルを変えない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
