---
specdojo:
  id: prj-0001:pjr-s7n9-register-change-notify
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: open
  priority: medium
  owner: PO
  registered_at: "2026-12-13T22:20:24Z"
  derived_from:
    - PJR-FRTY
---

# PJR-S7N9 register の変化をオーケストレーターの TUI へ伝える方式

## 1. 背景

PTY のラッパーで TUI を起動し、specdojo の監視が register の変化を決まった短い通知で注入する（案 A）。本文は流さず、待ち受けのときだけ、通知は読み取りのきっかけに限る

## 2. 入力

- 利用者の提案（2026-12-14、indie）: hcom のように TUI を PTY 経由で起動し、specdojo のコマンドが register を定期的に監視して、変化があったら TUI に伝える構成
- 統括の一括承認の模型と許可する操作は PJR-M9H2 の決定に従う

## 3. 検討した選択肢

| 選択肢 | 内容   | 利点   | 懸念   |
| ------ | ------ | ------ | ------ |
| A      | _TODO_ | _TODO_ | _TODO_ |

## 4. 決定内容

_TODO_: 採択した内容を明確に記載する。

## 5. 採択理由

- _TODO_: 判断根拠を記載する。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 決定者   | _TODO_ |
| 決定日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は `commit` または `PR` を記載する。`PR` の場合は証跡に PR URL と merge SHA を本文テキストで記載する。
- 不可逆・高リスク・framework schema 破壊的変更に該当する決定は `PR` 方式で承認する。

## 7. 影響範囲とフォローアップ

| 項目       | 内容   |
| ---------- | ------ |
| 影響範囲   | _TODO_ |
| 必要な対応 | _TODO_ |
| 追跡先     | _TODO_ |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
