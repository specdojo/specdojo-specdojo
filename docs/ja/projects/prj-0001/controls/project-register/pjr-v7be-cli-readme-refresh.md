---
specdojo:
  id: prj-0001:pjr-v7be-cli-readme-refresh
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-17T11:19:56Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-17T12:11:54Z"
  conclusion: README の日英を各 98 行に書き直し、cli の develop へ取り込んだ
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

| No  | 作業                                                                 | 担当               | 状態 | メモ                                                                           |
| --- | -------------------------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------ |
| 1   | specdojo.org・Quick Start・今の CLI の `--help` と README を見比べる | executor           | done | 題材と順番、`engines`、npm script の名前、オプションを確かめた                 |
| 2   | `README.md` と `README.ja.md` を同じ章の構成で書き直す               | executor           | done | 各 98 行                                                                       |
| 3   | README から外した説明が正本の文書にあるかを確かめる                  | executor           | done | 無いものは対応結果の一覧に書いた                                               |
| 4   | 文書の検査とテストを流す                                             | 親の検証           | open | executor の後に親の runner が流すため                                          |
| 5   | リンク先が開けることと、始め方の手順が通ることを確かめる             | オーケストレーター | open | 完了条件で担当が決まっている。手順の通しの試しは executor の権限で流せなかった |

## 5. 対応結果

`cli:README.md` と `cli:README.ja.md` を、概要・できること・使い始める・詳しい文書・ライセンスとフィードバックの同じ構成で書き直した。どちらも 98 行で、目安の 100 行に収まる。

### 5.1. 判断したこと

- 始め方の順番は、完了条件と specdojo.org の順（起票してから `repos` をつなぐ）にした。Quick Start は `repos` をつないでから起票する。題材（`landing-page` に FAQ を加える）と todo の題名・`topic` は Quick Start に合わせた。
- `integration_branch` の例は specdojo.org と同じ `main` にし、Git flow なら `develop` と添えた。Quick Start の例は `develop` である。
- `exec run` は Quick Start と同じく agent を指定しない形にした。`init` で exec を有効にすると振り分けが作られるため、`--executor-by`・`--reporter-by` は要らない。

### 5.2. README から外し、正本の文書に見当たらない説明

| 外した説明                                                                                                                       | 近い記述がある文書                                                                                                   |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 型も npm package から参照するため、`package-lock.json` で SpecDojo と同じ版に固定される                                          | 同梱の型を参照することは [[specdojo:practice-system-composition-guide\|型の構成ガイド]] にある。版の固定の説明は無い |
| 利用リポジトリでのオーケストレーターの設定の配置先（`.claude/agents/`・`.opencode/agents/` の `specdojo-orchestrator.md`）の一覧 | codex と antigravity の配置先は [[specdojo:orchestrator-operation-guide\|オーケストレーター運用ガイド]] にある       |
| `@specdojo/docs-lint` は必須ではないという明記                                                                                   | 導入の手順は [[specdojo:docs-editing-guide\|ドキュメント編集ガイド]] にある                                          |

テンプレートリポジトリの章、v0.3.0 移行ガイドの案内、`grade` を package に含まないとした説明は、今と合わないため外した。

### 5.3. CHANGELOG に書く事項

`[Unreleased]` の「変更」に入れる文案:

> - `README.md` と `README.ja.md` を、概要・始め方・詳しい文書への入口に絞って書き直しました。始め方を specdojo.org と Quick Start ガイドの題材（`landing-page` に FAQ を加える）にそろえ、初期設定の commit の手順を足しました。テンプレートリポジトリとしての導入と v0.3.0 移行ガイドの案内は外しました（PJR-V7BE）。

### 5.4. 残課題

- specdojo.org の表示が今の CLI と食い違う。確認した時点（2026-12-17）で、Node.js の要件が 22.13 以上、antigravity の起動が `orch:flash`、`git init` に `-b develop` が無い。この項目の対象外のため直していない。次のアクション: オーケストレーターが別の項目で扱うかを決める。
- 分野の日本語名が [[specdojo:specdojo-philosophy|SpecDojo の考え方]] の決まり（初出は「Continuous Specification Engineering（CSpE）」）と違う。README は完了条件に従い「継続的仕様工学（Continuous Specification Engineering; CSpE）」とした。次のアクション: オーケストレーターが、正本の文書を新しい名前に合わせるかを利用者に確かめる。
- 上の一覧の説明を正本の文書に足すかは未決である。次のアクション: オーケストレーターが要否を決める。

## 6. 関連ドキュメント

- [[specdojo:quick-start-guide|Quick Start ガイド]]
- [[specdojo:specdojo-philosophy|SpecDojo の考え方]]
- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]]
- [[specdojo:command-reference|CLI コマンドリファレンス]]
