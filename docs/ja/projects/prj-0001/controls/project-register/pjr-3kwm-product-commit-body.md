---
specdojo:
  id: prj-0001:pjr-3kwm-product-commit-body
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-10T11:30:04Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-BNMV
---

# PJR-3KWM プロダクトへの commit の本文に変更の理由を書けるようにする

## 1. 概要

exec run --register がプロダクトのリポジトリへ積む commit は、1 行目が commit_subject_template、本文が Refs: の行だけで、上流へ PR を出すプロジェクトでは利用者が push の前に毎回本文を書き直している。commit の本文に変更の理由を入れられるようにし、上流の PR にそのまま出せる形にする

## 2. 入力

- 依頼（2026-12-10、上流へ PR を出しているプロジェクトから）: commit の本文に変更の理由を入れたい。案は、reporter が result から本文を書く、個票に本文の節を置く、など。上流の PR（<https://github.com/naoji3x/OpenFisca-Japan-specdojo/pull/518>・#519）で毎回起きている
- 利用者の判断（2026-12-10）: Refs: の行を出さない選択は作らない。Refs: は項目とプロダクトの変更を結びつけ、流し直しの数え方（countPriorItemCommits）と追跡が頼っているため残す。本文は上流の読み手に通じる言葉で書き、登録簿の ID は Refs: の行だけに置く
- 今の作り: cli:src/exec/register-product-message.ts。関連: PJR-BNMV（プロダクトの commit とブランチの形を選べるようにした）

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
