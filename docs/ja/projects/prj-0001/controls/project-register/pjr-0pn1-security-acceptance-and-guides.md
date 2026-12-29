---
specdojo:
  id: prj-0001:pjr-0pn1-security-acceptance-and-guides
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-29T00:08:40Z"
  due_on: "2027-01-12"
  derived_from:
    - PJR-K34B
  depends_on:
    - PJR-7QG0
---

# PJR-0PN1 セキュリティの受入条件を書き、ガイドと SECURITY.md・CONTRIBUTING.md を受け持ちの決定に合わせる

## 1. 概要

受入条件を定め、ガイドを利用者の設定の仕方に絞り、報告の対象と判断の基準を公開の文書に書く

## 2. 入力

- ガイドの差分の案 1〜4 は PJR-C1BV の対応結果
- 配布の Dev Container はリポジトリの親フォルダを丸ごと見せる。codex を含めると seccomp の制限が外れる。agy の sandbox はコンテナの中で外れることがある。用意する環境の説明に、この 3 点を入れる

## 3. 完了条件

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-security-safety.md` に受入条件があり、要件 ID と対応する
- `cli:docs/ja/specdojo/guides/exec-config-guide.md` に受け持ちの範囲と、利用者が用意する環境（使い方の場面ごと）があり、仕組みの詳細は設計への参照になっている。英語版と翻訳元のハッシュも合う
- `cli:SECURITY.md` に報告の対象と対象外、`cli:CONTRIBUTING.md` に新しい抜け道への対応の基準がある
- 検査は親の検証で確かめる

## 4. 作業内容

| No  | 作業                     | 担当 | 状態 | メモ |
| --- | ------------------------ | ---- | ---- | ---- |
| 1   | 受入条件を書く           | ARC  | open | -    |
| 2   | ガイドと公開の文書を直す | ARC  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
