---
specdojo:
  id: prj-0001:pjr-vsdw-stop-loading-dotenv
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
  registered_at: "2026-12-28T10:35:23Z"
  due_on: "2026-12-29"
  completed_at: "2026-12-28T11:06:58Z"
  conclusion: 起動のときに .env を読み込むのをやめた。残っている SPECDOJO_ の設定と agent の鍵の名前は、doctor が値を出さずに案内する。hotfix/0.22.3 に入れた。
  derived_from:
    - PJR-Q1TN
---

# PJR-VSDW 起動のときに .env を読み込むのをやめる

## 1. 概要

SpecDojo は起動のたびにリポジトリ直下の .env を環境変数へ取り込むが、今は使う理由が無く、agent が置いた .env が後の処理に効く入口になっている。読み込みごと無くす。

## 2. 入力

- 利用者の方針（2026-12-28）。使っていないなら、パッチリリースでも読み込まないようにしてよい。入れる版は 0.22.3（`hotfix/0.22.3`）
- 読み込みは `cli:src/shared/specdojo-config.ts` から `cli:src/shared/env-file.ts` を呼ぶ 1 か所。2026 年 3 月に設定ファイルと一緒に入った。project の選択は `.specdojo/specdojo.config.json` と `SPECDOJO_PROJECT` で足りる
- PJR-Q1TN と PJR-TCDM で足した「取り込まない名前の一覧」は、読み込みを無くせば要らない
- 影響がありうるのは、`.env` に agent の API の鍵か `SPECDOJO_` で始まる設定を書いている利用者。どのガイドにも手順は無い

## 3. 完了条件

- どのコマンドも、本体・task の作業ツリーのどちらでも、`.env` の値を環境変数へ取り込まない。agent・親の検証・hook へも渡らない
- 起動する側の環境変数は、今までどおり効く。`SPECDOJO_PROJECT` などの優先の順は変わらない
- 要らなくなったコード・テスト・依存（`dotenv`）を消してある。`dotenv` をほかで使っていないことを確かめてある。`package.json` と `package-lock.json` を executor が変えられないときは、変える行を対応結果に書く
- `doctor` は、リポジトリ直下の `.env` に `SPECDOJO_` で始まる名前か、対応する agent の CLI の API の鍵の名前があるときだけ、読み込まなくなったことと、起動する側の環境変数へ移すことを案内する。名前だけを出し、値は出さない。必須の失敗にはしない。`.env` が無い、またはほかの名前だけのときは何も出さない
- `.env` を取り込むと書いてあるガイド・リファレンス（日本語と英語）を直し、英語版の翻訳元のハッシュを更新してある。agent に `.env` を読ませない決まりは変えない
- 攻撃の形（作業ツリーに置いた `.env` の `GIT_`・接続先・`PATH` など）が効かないことと、ふつうの使い方が変わらないことを、テストで確かめてある
- `CHANGELOG.md`・このリポジトリの保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」（移行の注意を含む）を書く。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                       | 担当               | 状態 | メモ                                                                 |
| --- | ---------------------------------------------------------- | ------------------ | ---- | -------------------------------------------------------------------- |
| 1   | `.env` の読み込みと、取り込まない名前の一覧を消す          | DEV                | done | `loadEnv` とその呼び出しをすべて消した                               |
| 2   | `doctor` に、`.env` に残る名前の案内を足す                 | DEV                | done | 警告だけで、終了コードは変えない                                     |
| 3   | 攻撃の形とふつうの使い方のテストを書く                     | DEV                | done | テストの実行は親の検証で行う                                         |
| 4   | ガイド・リファレンス（日本語と英語）を直す                 | DEV                | done | 英語版の翻訳元のハッシュも更新した                                   |
| 5   | `package.json` と `package-lock.json` から `dotenv` を消す | オーケストレーター | open | 保護された設定で executor は変えられない。変える行は対応結果に書いた |

## 5. 対応結果

### 5.1. 実施内容

- 読み込み: `cli:src/shared/specdojo-config.ts` の `loadEnv` と、`loadConfig` を含むすべての呼び出しを消した。どのコマンドも `.env` を環境変数へ取り込まない。project の選択の順（`--project`、`SPECDOJO_PROJECT`、`current_project`、先頭の project）は変えていない。
- 取り込まない名前の一覧: 消した。`cli:src/shared/env-file.ts` は、`doctor` が使う「`.env` に書かれた名前だけを返す関数」に置き換えた。値は返さず、環境変数にも入れない。
- `doctor`: `.env` に `SPECDOJO_` で始まる名前か agent の CLI の鍵の名前があるときだけ、`.env` の行に警告を出す。鍵の名前は `cli:src/shared/agent-cli.ts` の `AGENT_CLI_CREDENTIAL_NAMES` に置いた。
- テスト: `.env` を本体と task の作業ツリーに置き、環境変数が変わらないこと、仕掛けた Git・Node のコマンドが動かないこと、起動する側の `SPECDOJO_PROJECT` が効くことを確かめる形に書き換えた。`doctor` の案内と、名前の取り出しのテストも足した。executor は実行していない。
- 文書: exec 設定ガイドと CLI コマンドリファレンス（導入と設定）の日本語版・英語版を直した。技術スタック定義から `dotenv` の行を消した。

### 5.2. 残る作業（dotenv の依存を消す）

`src`・`tests`・`tools`・`packages`・`templates` に `dotenv` を使う所は残っていない。`package-lock.json` でも、`dotenv` に依存するのは最上位だけである。統合の後に、次の行を消す（`npm uninstall dotenv` でも同じ）。

- `cli:package.json` の `dependencies`: `"dotenv": "^18.0.10",`
- `cli:package-lock.json` の `packages[""].dependencies`: `"dotenv": "^18.0.10",`
- `cli:package-lock.json` の `"node_modules/dotenv": { ... }` の項目全体（`version` は `18.0.10`）

### 5.3. CHANGELOG に書く事項

- 変更: リポジトリ直下の `.env` を環境変数へ取り込まなくなった。作業ツリーに agent が書いた `.env` の値が、後で起動する agent・親の検証・hook に渡ることを防ぐ。
- 移行の注意: `.env` に agent の API の鍵や `SPECDOJO_` で始まる設定を書いていた場合は、`specdojo` を起動する側の環境変数へ移す。`specdojo doctor` が、残っている名前を値を出さずに示す。
- 依存: `dotenv` を外した（上の残る作業を済ませた場合）。

### 5.4. 仮定

- _ASSUMPTION_: `doctor` が見る鍵の名前には、Copilot CLI が読む `GH_TOKEN`・`GITHUB_TOKEN` を含めた。ほかの用途で `.env` に書いている利用者にも案内が出る。OpenCode は接続先ごとに名前が違うため、代表的なものだけにした。不要なら `AGENT_CLI_CREDENTIAL_NAMES` から外す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-q1tn-guard-red-team-fixes|PJR-Q1TN]]
- [[prj-0001:pjr-tcdm-guard-worktree-env-and-git-config|PJR-TCDM]]
- [[specdojo:exec-config-guide|exec設定ガイド]]
- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]
- [[tsd-index|SpecDojo 技術スタック定義]]
