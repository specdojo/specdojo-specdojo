---
specdojo:
  id: prj-0001:pjr-vsdw-stop-loading-dotenv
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
  registered_at: "2026-12-28T10:35:23Z"
  due_on: "2026-12-29"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
