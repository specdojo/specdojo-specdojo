---
specdojo:
  id: prj-0001:pjr-9d8t-register-id-avoid-read-deny
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-28T15:20:07Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-28T17:22:13Z"
  conclusion: 採番した ID で個票が読み取りの拒否に当たるときは引き直し、避けられないときは警告する。0.23.0 に入る。
  derived_from:
    - PJR-DE1B
---

# PJR-9D8T 採番した ID が読み取りの拒否の規則に当たるときに、別の ID を引く

## 1. 概要

PJR-DE1B の指摘 2。拒否に `*key*` などがあるリポジトリで PJR-KEY1 のような ID が付くと、agent が個票を読めない。起票の検査は仮の ID で調べるため気付かない

## 2. 入力

- `cli:src/register/create-commands.ts` の `ticketName` と `cli:src/register/topic-readability.ts` の `nameDeny`。仮の ID `PJR-0000` で調べている

## 3. 完了条件

- 採番した後の実際のファイル名が読み取りの拒否に当たるときは、当たらない ID を引き直す
- 引き直しても当たるときは、止めずに、原因の規則を示して警告する
- `--id` で ID を明示したときは引き直さず、警告する
- 上の場合分けのテストがある。対応結果に「CHANGELOG に書く事項」がある。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ                                                                             |
| --- | ---------------------------------- | ---- | ---- | -------------------------------------------------------------------------------- |
| 1   | 採番と検査の順を直し、テストを書く | DEV  | done | 採番後の実際の個票名で読み取り拒否を調べ、引き直しと警告を実装し、テストを足した |

## 5. 対応結果

### 5.1. 実施内容

- `register add` の採番（`planRegisterItem` / `pickPjrId`）で、実際の個票ファイル名（`pjr-xxxx-<topic>.md`）が agent の読み取りの拒否規則に当たるかを調べ、当たるときは当たらない未使用 ID を引き直すようにした。
- 上限まで引き直してもすべての候補が拒否規則に当たるときは、起票を止めずに最初の未使用 ID を採用し、原因の規則（provider・規則・設定ファイル）と `register renumber` または規則の見直しを示す警告を出すようにした。
- `--id` で ID を明示したときは引き直さず、実際の個票ファイル名が拒否規則に当たる場合は起票を続けたうえで同じ警告を出すようにした。明示 ID と組み合わせた導出 topic からは、仮の ID `PJR-0000` でも原因の語を除いておき、後から `register renumber` したときに読める名前になるようにした。
- 上の 3 つの場合分けについて、`planRegisterItem` の単体テストと `register add` の統合テストを追加した。
- 成果物: `cli:src/register/core.ts`、`cli:src/register/topic-readability.ts`、`cli:src/register/command-types.ts`、`cli:src/register/register.ts`、`cli:src/register/create-commands.ts`、`cli:tests/src/register/register.test.ts`、`cli:tests/src/register/topic-readability.integration.test.ts`。
- 残課題: なし。

### 5.2. CHANGELOG に書く事項

- 区分: 不具合修正
- 文案: `register add` で採番した ID を含む個票ファイル名（例: `*key*` を拒む設定での `pjr-key1-<topic>.md`）が agent の読み取りの拒否規則に当たるとき、当たらない ID を引き直します。引き直しても当たるときと `--id` を明示したときは、起票を止めずに原因の規則を示して警告します。

## 6. 関連ドキュメント

- [[prj-0001:pjr-de1b-v0230-audit-register-and-kata|PJR-DE1B 0.23.0 の実装を監査する（登録簿・型・そのほかのコマンド）]]
- [[prj-0001:pjr-7f1m-unreadable-ticket-names|PJR-7F1M agent が読めない名前の個票を、起票と実行の前に見つける]]
- [[specdojo:register-operation-guide|登録簿運用ガイド]]
