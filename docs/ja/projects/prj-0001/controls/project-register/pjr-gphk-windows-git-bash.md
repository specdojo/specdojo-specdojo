---
specdojo:
  id: prj-0001:pjr-gphk-windows-git-bash
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  owner: DEV
  registered_at: "2026-12-23T22:22:53Z"
  due_on: "2026-12-31"
  block_reason: "parent validation failed: cli:test-unit"
  derived_from:
    - PJR-B2GB
---

# PJR-GPHK Windows で Git Bash を前提に、agent と CLI の起動を直す

## 1. 概要

Windows（Git Bash）で、オーケストレーターの起動、agent への引数、@specdojo/update の版の指定が崩れる不具合を直す

## 2. 入力

- 2026-12-24 に indie が、Windows は Git Bash を使う前提で直し、0.20.0 に入れると決めた

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。2026-12-24 に indie が、Windows は Git Bash を使う前提と決めた。指摘の詳しい内容は、PJR-B2GB の F05・F16 と PJR-EWG0 の No 9 にある。

- agent のコマンド（executor・reporter・試し実行・監視の診断・受信箱の仕分けなど、`shell: true` で起動する所）は、Windows では Git for Windows の `bash.exe` を明示して動かす。引数の単一引用符・コマンドの前に置く環境変数・空白を含むパスが、Linux と同じに渡る。Linux・macOS の動きは変えない。
- `bash.exe` の探し方（利用者の指定、`git` の場所からの導出、既定の導入先の順など）を 1 か所に置く。WSL の `System32\bash.exe` を選ばない。見つからなければ、`doctor` と `exec run` の開始前に、Git for Windows の導入を案内して止める。
- Git Bash のパスの自動変換（`/` で始まる引数など）で、渡す値が変わらないことを確かめるか、変わらないように防ぐ。
- `orchestrator launch` は、npm で入れた CLI（`claude.cmd` など）を既存の `platformSpawn` に通して起動する。`package.json` に足す `orch:` の script は、npm が `cmd.exe` で流しても動く形にする。改行を含む本文を shim の引数で渡さない。
- `@specdojo/update` は、Windows で `npm`・`pnpm`・`yarn` に渡す `specdojo@^<版>` と `--to` の値が変わらない。
- 日本語版の Quick Start・設定リファレンス・job のガイドの Windows の説明を、直した動きに合わせる。job の段が `cmd.exe` で動く今の決まりは変えず、agent のコマンドとの違いを書く。英語の Quick Start は PJR-AW40 で直すので変えない。
- Windows の分岐を platform を渡して確かめる単体テストがあり、`cli:.github/workflows/onboarding.yml` の Windows の job に足す確かめ方の案を対応結果に書く（workflow は保護された設定なので変えない）。実機で確かめる手順も、上から順に流せる形で対応結果に書く。
- 直したものごとに、起きることを再現するテストを先に足し（小さな一時リポジトリでよい）、直した後に通る。再現できない指摘は直さず、理由を対応結果に書く。
- 画面の文は、`output_locale` の日本語と英語の両方を言語ごとの表に足す。動きや設定が変わる所は、日本語と英語のリファレンスとガイドの両方を合わせ、英語版の `translated_from` を更新する。
- 監査の個票にない問題を見つけたら、直さずに申し送りに書く。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・型検査・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
