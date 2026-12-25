---
specdojo:
  id: prj-0002:pjr-20e8-lp-push-wording
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-25T11:58:38Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-Z6NM
---

# PJR-20E8 LP の「オーケストレーターは git push を行わない」の説明を今の動きに合わせる

## 1. 概要

LP の始め方にある「オーケストレーターは…git push や破壊的な操作は行いません」という説明が、今の動きとずれている。オーケストレーターは、承認を得れば決まった範囲へ push でき（`guarded-push`）、登録簿の同期を有効にした project では記帳も自動で push される。読む人が誤解しないように、日本語と英語の文を合わせて直す。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- 始め方の説明が、specdojo 0.20.0 の配布のオーケストレーターの動き（承認を得た範囲の push、登録簿の同期の push、直接の `git push`・`main` への push・履歴の書き換えをしないこと）と矛盾しない。
- 直した日本語の文と英語の文を、適用の前に利用者が確かめている。
- 日本語と英語の文が、同じ範囲・条件・強さを述べている。同じ説明がほかの節に残っていない。
- specdojo-lp の format-check・lint-md・lint-ts・typecheck・build が親の検証として通る。
- specdojo-lp の `CHANGELOG.md` の `Unreleased` に 1 行書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
