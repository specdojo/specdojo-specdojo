---
specdojo:
  id: prj-0002:pjr-c3pg-lp-get-started-refresh
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: easy
  registered_at: "2026-12-17T11:26:13Z"
  due_on: "2026-12-24"
  derived_from:
    - prj-0001:PJR-W2F6
---

# PJR-C3PG specdojo.org の始め方を今の SpecDojo に合わせる

## 1. 概要

Node.js の版、Antigravity の起動の script、最初のブランチを直し、公開に向けて引き渡す

## 2. 入力

- 利用者の承認（indie、2026-12-17、prj-0001 のセッション）: 直す。SpecDojo 0.19.0 を待たずに公開する。main への反映は利用者へ引き渡す
- 確認した食い違い（2026-12-17）: Node.js が 22.13 以上（正しくは 22.17 以上）、Antigravity が orch:flash（正しくは orch:agy）、git init にブランチの指定がない。対象は specdojo-lp の src/components/sections/GetStarted.astro
- 公開中のページは旧サイトと旧リポジトリへリンクしている。直し（PJR-QN3P）は specdojo-lp の develop にあり、main へは未反映（develop が 10 件先行、main だけの commit が 4 件）
- 完了条件の案（prj-0002 のオーケストレーターが確かめて完了条件の章へ書く）: 上の 3 点を直し、ほかの provider の script とコマンドも今の init と CLI に合わせる。git init -b develop とし Quick Start ガイドと食い違わない。旧サイトへのリンクが残らない。CHANGELOG の Unreleased に書く。デザインと文章の主旨、LP 自身の開発に要る Node.js の版は変えない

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
