---
specdojo:
  id: prj-0001:pjr-v7be-cli-readme-refresh
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-17T11:19:56Z"
  due_on: "2026-12-24"
  commit_type: docs
  commit_scope: readme
---

# PJR-V7BE specdojo-cli の README（日英）を今の導入方法に合わせ、入口に絞る

## 1. 概要

テンプレートリポジトリや grade などの古い説明を除き、始め方を specdojo.org と Quick Start にそろえて短くする

## 2. 入力

- 利用者の承認（indie、2026-12-17）: 日英とも直し、0.19.0 に含める。期限は 12/24
- 利用者の指摘: テンプレートリポジトリはやめた。導入方法が <https://specdojo.org> と合っていない
- 確認した食い違い（2026-12-17）: GitHub のテンプレートの設定は外れている。v0.3.0 移行ガイドは非推奨。grade run は package にある。初期設定の commit の手順がない。日本語版にシビックテックの紹介がない

## 3. 完了条件

- `README.md`（英語）と `README.ja.md`（日本語）が、同じ章の構成と同じ事実で書かれている。シビックテックの紹介も両方にある。目安は各 100 行ほどとし、超える場合は理由を対応結果に書く。
- README は、SpecDojo の概要、始め方の短い手順、詳しい文書への入口に絞る。CLI のオプションの説明、provider ごとの規約や経緯、個別の設定の説明は載せず、正本の文書へリンクする。README から外す説明が正本の文書に無い場合は、落とさずに対応結果に一覧で書く。
- 始め方は、`https://specdojo.org` と Quick Start ガイドと同じ題材（`landing-page`）・同じ順番にする。導入、`specdojo init`、オーケストレーターの起動、起票、プロダクトリポジトリの接続、完了条件、`exec run --register --worktree`、確かめて close までを含む。
- プロジェクトリポジトリは `git init -b develop` で作り、`exec run` の前に初期設定を commit する手順がある。
- Node.js の要件が `package.json` の `engines`（22.17 以上）と合う。npm script の名前が `src/shared/provider-scaffold.ts` と合う。載せたコマンドとオプションが、今の CLI の `--help` にある。
- テンプレートリポジトリとして導入する章と、冒頭の v0.3.0 移行ガイドの案内がない。版を上げる方法は `specdojo update` と `CHANGELOG.md` への案内だけにする。
- `grade` の説明が今の実装（`grade run` が package にあり、区分は experimental）と合う。
- push の説明が今の仕組みと合う（オーケストレーターは直接の `git push` をせず、承認を得て `guarded-push` の範囲だけを送る）。
- 分野の名前は、日本語では「継続的仕様工学（Continuous Specification Engineering; CSpE）」とする。
- 製品の文書へのリンクは `https://docs.specdojo.org/`、リポジトリへのリンクは `https://github.com/specdojo/specdojo-cli` を指す。英語版がある文書は英語版へ、ないものは日本語だと分かるように書く。npm のページでも開けるよう、`docs/` への相対リンクを使わない。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。`package.json`・保護された設定・ほかの文書は変えない。
- 文書の検査とテストは親の検証とオーケストレーターで確かめる。リンク先が開けることはオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
