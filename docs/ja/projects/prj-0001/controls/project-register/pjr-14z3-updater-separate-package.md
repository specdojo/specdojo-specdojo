---
specdojo:
  id: prj-0001:pjr-14z3-updater-separate-package
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: open
  priority: high
  owner: PO
  registered_at: "2026-12-18T23:00:08Z"
  due_on: "2026-12-24"
---

# PJR-14Z3 更新の道具を別のパッケージ（@specdojo/update）にする

## 1. 背景

specdojo update の手順を本体から分け、いつも最新の版で流せる別のパッケージにする。古い設定を読む段は古い版に任せ、移行はお知らせのデータとして書く。

## 2. 入力

- 2026-12-19 indie: 0.18.0 の update は入れてから移行を示す作りで、0.19.0 は `register_sync` を読めないため移せない。一時的な migrate のコマンドを本体に足すのは良くない。update 自体を別のコマンドにした方がよい。
- npm の組織 specdojo は indie が持っている（2026-12-19）。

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
