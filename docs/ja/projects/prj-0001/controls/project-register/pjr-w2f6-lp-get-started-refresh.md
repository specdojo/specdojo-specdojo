---
specdojo:
  id: prj-0001:pjr-w2f6-lp-get-started-refresh
  type: project
  status: deprecated
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: rejected
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-17T11:20:34Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-17T11:26:30Z"
  conclusion: prj-0002 の PJR-C3PG で扱う
  commit_type: fix
  commit_scope: lp
---

# PJR-W2F6 specdojo.org の始め方を今の SpecDojo に合わせる

## 1. 概要

Node.js の版、Antigravity の起動の script、最初のブランチを直し、公開に向けて引き渡す

## 2. 入力

- 利用者の承認（indie、2026-12-17）: 直す。0.19.0 を待たずに公開する。main への反映は利用者へ引き渡す
- 確認した食い違い（2026-12-17）: Node.js が 22.13 以上（正しくは 22.17 以上）、Antigravity が orch:flash（正しくは orch:agy）、git init にブランチの指定がない。対象は specdojo-lp の src/components/sections/GetStarted.astro
- 公開中のページは旧サイトと旧リポジトリへリンクしている。直し（PJR-QN3P）は specdojo-lp の develop にあり、main へは未反映（10 件先行）

## 3. 完了条件

- 始め方の Node.js の要件が 22.17 以上になっている。
- Antigravity の起動の npm script が、SpecDojo の `init` が実際に作る名前（`orch:agy`）になっている。ほかの provider の script の名前も、今の `init` が作る名前と合う。
- プロジェクトリポジトリを `git init -b develop` で作り、Quick Start ガイドの手順と食い違わない。
- 始め方に載せたコマンドとオプションが、今の CLI にある。食い違いがほかにあれば直し、対応結果に書く。
- 製品の文書とリポジトリへのリンクが `docs.specdojo.org` と `specdojo/specdojo-cli` を指し、旧サイト（`specdojo.github.io/specdojo`）を指すものが残っていない。
- `specdojo-lp` の `CHANGELOG.md` の Unreleased に、今回の変更を書いている。
- デザイン・文章の主旨・始め方のほかの節は変えない。LP 自身の開発に要る Node.js の版（`README.md` の記載）は変えない。依存・`package.json`・保護された設定は変えない。
- 整形・lint・型検査・ビルドは親の検証とオーケストレーターで確かめる。
- `main` への反映と公開は対象外とする。オーケストレーターが変更の範囲を示して利用者へ引き渡す。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
