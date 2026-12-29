---
specdojo:
  id: prj-0001:pjr-mtkx-isolated-test-execution-design
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-29T00:08:56Z"
  due_on: "2027-01-19"
  derived_from:
    - PJR-K34B
---

# PJR-MTKX agent の書いたテストを、通信なし・空のホームで動かす仕組みを設計する

## 1. 概要

検査の見落としがあっても被害が出にくいよう、親検証と executor のテストの実行を隔離する方式を比べて決める材料を作る

## 2. 入力

- 対象は runner の親検証と、executor が作業中に流すテストの両方。動く環境は Linux・macOS・WSL・Windows と Dev Container
- 実装はしない。採る方式は利用者が決める

## 3. 完了条件

- 方式（環境変数の絞り込みと空のホーム、OS の sandbox、コンテナ、provider の sandbox など）ごとに、防げるもの・動く環境・速さ・手間・壊れる今のテストの種類を比べた表がある
- 小さく試した結果と、試していないことが分けて書いてある
- 段階を分けた勧めと、その理由がある
- 変えるのはこの個票だけ。検査は親の検証で確かめる

## 4. 作業内容

| No  | 作業               | 担当 | 状態 | メモ |
| --- | ------------------ | ---- | ---- | ---- |
| 1   | 方式を調べて比べる | ARC  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
