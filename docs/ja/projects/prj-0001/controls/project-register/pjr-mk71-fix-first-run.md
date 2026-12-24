---
specdojo:
  id: prj-0001:pjr-mk71-fix-first-run
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-23T22:17:38Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-24T00:35:05Z"
  conclusion: 対話の init が最初に言語を聞くようにし、init の後の起動・project の追加・流し直し・.gitattributes の順番の不具合を直した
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

| No  | 作業                                                       | 担当                          | 状態 | メモ                                                                              |
| --- | ---------------------------------------------------------- | ----------------------------- | ---- | --------------------------------------------------------------------------------- |
| 1   | 指摘を再現するテストを先に足す                             | DEV                           | done | 直す前は 24 件のうち 22 件が失敗し、すべての指摘を再現した                        |
| 2   | F01・F02・F06・F09（起動と `init` の流し直し）を直す       | DEV                           | done | `init`・`orchestrator launch`・`orchestrator attach`                              |
| 3   | F04（`.gitattributes`）を直す                              | DEV                           | done | `*` の行を既存の行の前に置く                                                      |
| 4   | F11・F12 と言語の質問に対応する                            | DEV                           | done | 画面の文を日英の表へ移し、雛形の注釈を英語にした                                  |
| 5   | README・日本語の Quick Start・日英のリファレンスを合わせる | DEV                           | done | 英語版 3 件の `translated_from` を更新した                                        |
| 6   | 整形・lint・型検査・関係するテストを流す                   | DEV                           | done | 対象を絞って流し、誤りなし                                                        |
| 7   | 全件のテストと `docs:build` を流す                         | 親 runner・オーケストレーター | done | 全件のテストは親の検証で通った。docs:build は 0.20.0 の公開前の検査でまとめて流す |

## 5. 対応結果

すべての指摘を一時リポジトリで再現してから直した。再現できなかった指摘はない。再現テストは `cli:tests/src/init/init-first-run.integration.test.ts` の 24 件で、直した後はすべて通る。

| 監査の ID | 直した後の動き                                                                                                                                                                                                       |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F01       | `projects` が空なら project なしで `orchestrator launch` が起動する。`orchestrator attach` は、登録簿を監視しないことと、project を作った後の起動し直しを示して起動する。設定に無い project の指定は今までどおり拒む |
| F02       | `init --project`（`--exec`・`--provider` 付きも）が空の `projects` に project を足し、保存済みのニックネームを名簿に使う。続けて `register add` が通る。前からある名簿にその名前が無ければ、直し方を示す             |
| F06       | 既存の設定の project と配置で、名簿・登録簿・カタログ・Git hook・`.gitignore` を作る。設定に無い project、読めない設定、`catalog_path` の無い `--catalog` は、何も書く前に止めて直し方を示す                         |
| F09       | `config init --project` を流し直すと、足りないファイルを作って続ける                                                                                                                                                 |
| F04       | 足す `*` の行を既存の行より前に置き、個別の指定を優先させる                                                                                                                                                          |
| F11       | 画面で案内する文書を、公開の文書サイトの URL にした                                                                                                                                                                  |
| F12       | 英語の設定では、画面と作るファイルに日本語が出ない。agent と skill への指示文は、日本語を正本とする仕様のため対象外とした                                                                                            |

対話の `init` は最初に言語を聞き、答えを `kata_locale` と `output_locale` の両方に使う。`--kata-locale` を渡したときと、設定がすでにあるときは聞かない。

CHANGELOG に書く事項は次のとおり。

- 対話の `init` が最初に言語を聞く。質問は 2 問から 3 問になる。
- `init` の画面が `output_locale` の言語になる。`--yes` と既定の設定では、英語だった画面が日本語になる。`devcontainer scaffold` と `devcontainer host-script` も同じ。
- `projects` が空でも、`orchestrator launch` と `orchestrator attach` が起動する。
- `init --project` が空の `projects` に project を足す。`config init --project` は途中から続けられる。
- 既存の設定がある `init` は、設定の project と配置に従う。設定に無い project と読めない設定は、書く前に止める。
- `.gitattributes` の `*` の行を、既存の行より前に足す。すでに末尾へ足されたファイルは自動では直さないため、個別の指定がある利用者は `*` の行を先頭へ移す。
- 配るスクリプトと provider の設定例の注釈が英語になる。動きは変わらないが、`update` では配布ファイルの更新として出る。

残課題は次のとおり。どれも直していない。

- オーケストレーター本文の「対話の `init` は provider とニックネームの 2 問だけを聞き」が古くなった。正本が保護された設定のため、変えていない。
- `config scaffold` と、`--project` を付けない `config init` の画面は、`output_locale` によらず英語のままである。
- `config scaffold --provider` の次の手順が示す `templates/<provider>/README.md` は、利用者のリポジトリに無い。
- `projects` が空の設定で対話の `init` を流し直すと、答えたニックネームは保存されない。
- 英語の Quick Start は PJR-AW40 で直す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-b2gb-audit-0200-onboarding]]: 指摘の根拠
- [[specdojo:quick-start-guide]]: 導入の手順
- [[specdojo:command-reference-setup]]: `init` と `config init` の動き
- [[specdojo:command-reference-orchestrator]]: `orchestrator launch` と `orchestrator attach` の動き
- [[specdojo:specdojo-config-reference]]: `output_locale` が効く範囲
- [[bps-init-required]]: 対話の入口の業務プロセス
