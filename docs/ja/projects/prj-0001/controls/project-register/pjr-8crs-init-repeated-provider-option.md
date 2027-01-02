---
specdojo:
  id: prj-0001:pjr-8crs-init-repeated-provider-option
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2027-01-02T12:14:52Z"
---

# PJR-8CRS init の --provider を 2 回書いたとき、最後の 1 つだけが黙って使われるのを直す

## 1. 概要

--provider claude --provider codex と書くと、エラーも出ずに codex だけが使われる。カンマ区切りと同じに扱うか、書き方を示して止める

## 2. 入力

- 確かめた事実（cli の develop `1658529a`、2027-01-02）: `init --yes --provider claude --provider codex` は終了コード 0 で、起動の script は codex の分だけが足された。`--provider claude,codex` では両方が足された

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
