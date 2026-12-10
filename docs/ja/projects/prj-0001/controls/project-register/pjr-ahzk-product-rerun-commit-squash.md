---
specdojo:
  id: prj-0001:pjr-ahzk-product-rerun-commit-squash
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-10T11:30:22Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-BNMV
---

# PJR-AHZK 流し直したときのプロダクトへの commit を PR の前に畳める形にする

## 1. 概要

review の項目を流し直すと、プロダクトのリポジトリに「(run N)」の commit が積み重なり、利用者が PR の前に squash している。統合先がまだ公開されていなければ前の commit に畳み、公開済みなら fixup! の commit にして rebase --autosquash で畳めるようにするなど、流し直しの commit の形を選べるようにする

## 2. 入力

- 依頼（2026-12-10、上流へ PR を出しているプロジェクトから）: 統合先が未公開なら前の commit に畳む、公開済みなら fixup! の commit にして rebase --autosquash で畳める、などの選択肢がほしい。上流の PR（<https://github.com/naoji3x/OpenFisca-Japan-specdojo/pull/518>・#519）で毎回起きている
- 論点: 統合先が公開済みかの判断（remote のブランチに含まれるか）、前の commit に畳むときに統合先の履歴を書き換えてよい範囲（公開済みの履歴を書き換える push はしない規則とのかね合い）、Refs: の行は残すこと（利用者の判断、2026-12-10）
- 今の作り: cli:src/exec/register-product-message.ts の runSuffix と countPriorItemCommits が、同じ Refs: の前の commit を数えて「(run N)」を付ける。関連: PJR-BNMV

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
