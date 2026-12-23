---
specdojo:
  id: prj-0001:pjr-mk71-fix-first-run
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  owner: DEV
  registered_at: "2026-12-23T22:17:38Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-B2GB
---

# PJR-MK71 init と最初の起動が、手順どおりに進まない不具合を直す

## 1. 概要

監査で見つかった、新しい利用者の最初の手順が止まる不具合と、既存の設定やファイルを壊す不具合を直す。対話の init で言語も聞く

## 2. 入力

- 2026-12-24 に indie が、監査の指摘と判断待ちの項目を推奨どおりに進めると承認した

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。指摘の詳しい内容（場所・条件・直し方の案）は、登録簿の監査の個票の表にある。

監査の個票は PJR-B2GB である。

- F01: 対話の `init` の直後（設定の `projects` が空）でも、`npm run orch:<name>` と `specdojo orchestrator launch` が起動する。`orchestrator attach` も同じ解決を通るなら合わせる。
- F02: 対話の `init` の後に `init --project prj-0001`（`--exec`・`--provider` を付けた場合も）を流すと、空の `projects` にその project が入り、保存済みのニックネームが名簿に使われる。続けて `register add --project prj-0001` が通る。
- F06: 既に project がある設定で `init` を流し直すと、既存の設定の project と配置で雛形を作る。引数の project が設定に無ければ、何も書く前に止め、直し方を示す。
- F09: `config init --project` が途中で止まっても、流し直して続けられる。
- F04: `.gitattributes` に足す `*` の行が、前からある個別の指定（`*.sln text eol=crlf`、`*.csv -text` など）の働きを変えない。
- F11・F12: `init` が次の手順で示す文書のパスは、利用者のリポジトリか公開の文書サイトで開けるものにする。英語の設定で `init` を流すと、画面と、作るファイル（名簿・カタログの題・`.gitignore`・`.gitattributes` の注釈を含む）に日本語が出ない。
- 対話の `init` は、最初に言語（ja / en）を 1 問聞き、答えを `kata_locale` と `output_locale` の両方に使う。以後の質問と画面はその言語で出す。既定の答えは環境の言語（`LC_ALL`・`LC_MESSAGES`・`LANG`）から決め、分からなければ `en` を示す。端末でない場合と `--yes` の既定は今までどおり `ja` で、`--kata-locale` を渡したときは聞かない。
- 英語と日本語の README と、日本語の Quick Start `cli:docs/ja/specdojo/guides/quick-start-guide.md` の手順が、直した後の動きと合っている。英語の Quick Start は別の項目（PJR-AW40）で直すので変えない。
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
