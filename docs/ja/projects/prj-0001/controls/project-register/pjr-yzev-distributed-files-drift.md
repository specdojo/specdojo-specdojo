---
specdojo:
  id: prj-0001:pjr-yzev-distributed-files-drift
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-18T13:31:46Z"
  due_on: "2026-12-24"
---

# PJR-YZEV 配った本文と skill が雛形より古いことを知らせ、手を加えていない写しだけを更新する

## 1. 概要

doctor が、配ったオーケストレーターの本文と skill が CLI の雛形より古いことを知らせ、利用者が手を加えていない写しだけを新しい雛形で上書きするコマンドを足す。今は --force で全部を上書きするしかない。

## 2. 入力

- 版の計画（indie、2026-12-18）: 0.19.0 に含める。期限は 12/24。
- 2026-12-18、このリポジトリの .agents/skills の 5 つのうち 4 つが雛形より古く、オンボーディングの skill に 0.19.0 で外した `register_sync` が残っていた。config scaffold は --force で全部を上書きするしかなく、自分で直した所も消える。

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
