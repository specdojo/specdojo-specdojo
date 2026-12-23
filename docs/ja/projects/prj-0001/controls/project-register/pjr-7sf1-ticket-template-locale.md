---
specdojo:
  id: prj-0001:pjr-7sf1-ticket-template-locale
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-23T13:17:56Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-23T17:31:16Z"
  conclusion: output_locale が en のとき、9 種類の個票を英語の雛形から作る。init の言語の指定 1 つで両方の設定が決まる
  derived_from:
    - PJR-CYHR
---

# PJR-7SF1 英語の設定で個票を英語の雛形から作り、init で選んだ言語を CLI の文にも使う

## 1. 概要

output_locale が en でも個票が日本語の雛形から作られ、init で英語を選んでも output_locale が設定されない。0.20.0 の英語の利用者が日本語の個票を受け取らないようにする

## 2. 入力

- PJR-3R7V で、個票の雛形の言語の切り替えは PJR-CYHR で扱うと決めて日本語に固定した。英語の雛形は用意できたので切り替える
- 2026-12-23 に PJR-WEY8 の案を確かめたときに見つかった
- 言語の選び方は PJR-E83H の決定（`output_locale`、最上位、既定は ja）に従う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 設定の `output_locale` が `en` のとき、`register add` が英語の雛形（英語版の `pjr-*-template.md`）から個票を作る。種類（todo・issue・decision・question・risk・change-request・note・epic・handoff）のすべてで確かめる。`ja` と設定なしの動きは変わらない。いまは `cli:src/register/core.ts` の `REGISTER_TEMPLATE_ROOTS` で日本語に固定している。
- 登録簿の個票を作るほかの入口（`orchestrator handoff`、`notice apply`、`init` が作る最初の項目など）も同じ決まりに従う。入口の一覧を対応結果に書く。
- 英語の個票で、`register add` の `--input`・`--section`・`--section-file`、`register update` の章と作業内容の表の直し、`close`（決定内容と承認の検査、作業内容の未記入の検査を含む）、`handoff` の章の更新が、日本語の個票と同じに動く。章の名前は日本語と英語のどちらでも指せる。`承認` と `Approval` の組が `cli:src/register/ticket-headings.ts` に無いので足す。
- 1 つの登録簿に日本語と英語の個票が混ざっていても動く。すでにある個票の見出しは書き換えない。
- `init` で英語を選んだ人が、手で設定を足さなくても、型と CLI の書く文の両方が英語になる。言語の質問は 1 回だけにし、`kata_locale` と `output_locale` の両方に書く。別々に決めたい人のために、オプションでは別に指定できるようにする。`ja` を選んだとき（既定）に作る設定と画面の流れは、質問の文のほかは変わらない。すでにある設定の `output_locale` は上書きしない。
- 前の決まりを固定しているテスト（`cli:tests/src/register/template-locale.test.ts`）は、新しい決まりに合わせて直し、理由を対応結果に書く。上のそれぞれをテストで確かめる。
- `init` と `output_locale` の説明を、`cli:docs/ja/specdojo/references/specdojo-config-reference.md`・`cli:docs/en/specdojo/references/specdojo-config-reference.md` と、コマンドリファレンスの `init`・`register` の日本語版・英語版で合わせる。英語の README と Quick Start の手順と食い違えば、直す案を対応結果に書く。
- agent への指示書と計画書の言語は別の項目（PJR-3FVP）で扱うので変えない。オーケストレーターの本文と配布の skill は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストも validations に載せない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                       |
| --- | -------------------------------------- | ---- | ---- | ------------------------------------------ |
| 1   | 個票を作る入口と読み取る箇所を洗い出す | DEV  | done | 一覧は対応結果に記載                       |
| 2   | 雛形の選び方と init の言語の質問を直す | DEV  | done | 実装済み。型検査は親の検証で確かめる       |
| 3   | テストと説明を合わせる                 | DEV  | done | 記述済み。テストの実行は親の検証で確かめる |

## 5. 対応結果

### 5.1. 実施内容

型検査・eslint・テスト・markdownlint と、実際の CLI での動作確認は、この作業の中では実行していない。親の検証とオーケストレーターの確認で確かめる。

- 個票の雛形を `output_locale` の言語で選ぶようにした（`cli:src/register/core.ts` の `registerTemplateRoots`、`cli:src/register/create-commands.ts`）。`ja` と設定なしは日本語の雛形を使う。`kata_locale` には従わない。
- 9 種類の雛形のすべての章を日本語と英語の組にし、`承認` と `Approval` を足した（`cli:src/register/ticket-headings.ts`）。章はどちらの名前でも指せる。`--input` が足す章の見出しは、その個票の言語に合わせる（`cli:src/register/input.ts`）。すでにある個票の見出しは書き換えない。
- `init` の言語の質問 1 回の答えを、`kata_locale` と `output_locale` の両方に使うようにした（`cli:src/init/init.ts`）。`--kata-locale en` も両方に効き、別に決めるときは新しい `--output-locale` を使う。`ja` のときは `output_locale` を書かない。すでにある `output_locale` は上書きせず、すでにある `kata_locale` から `output_locale` を推測もしない。
- 設定リファレンスと、コマンドリファレンスの `init`・`register` を、日本語版と英語版で合わせた。`orchestrator` のリファレンスにも「個票の章の見出しは日本語の雛形のまま」という文が 2 か所あり、今回の変更で誤りになるため両言語で直した。

### 5.2. 個票を作る入口

次の入口はどれも `register add` の処理を通るので、同じ決まりに従う。

- `register add`（1 件、`--batch`、同じリポジトリの別の project への `--project`）
- `orchestrator handoff`
- `orchestrator night`（承認待ちの起票）
- `orchestrator inbox-triage`（question と handoff の起票）
- `notice apply`
- `coordinator plan draft`

別のリポジトリへの `register add` は、相手のリポジトリの設定と CLI の版に従う。`init` と `register scaffold` は一覧と派生ビューだけを作り、個票は作らない。`exec smoke` はすでにある個票を更新するだけである。

### 5.3. テストを直した理由

`cli:tests/src/register/template-locale.test.ts` は、PJR-3R7V の「個票の雛形は日本語に固定する」という決まりを確かめていた。英語の雛形がそろい、`output_locale` に従う決まりへ変わったため書き直した。9 種類の作成、両言語の章名、入力の章、言語の混在、`close`、`handoff` を確かめる。`init`・`notice`・`orchestrator` のテストと、コマンドの形の snapshot（`--output-locale`）も合わせた。

`cli:tests/src/notice/notice.integration.test.ts` の英語の設定のテストは、最初の親の検証で落ちた。準備が日本語の雛形だけを試しのリポジトリに写し、利用リポジトリの日本語版が優先されたためである。本体は変えず、準備で英語の雛形も写すようにした。

`register close` が本文を検査するのは作業内容の表だけで、決定内容と承認の章を検査する処理は `cli:src` に見つからなかった。英語の decision で両方の章を埋めて close するテストを書き、検査そのものは足していない。

### 5.4. CHANGELOG に書く事項

- `output_locale: en` のとき、新しい個票を英語の雛形から作る。すでにある個票は変わらない。
- `init --kata-locale en` が `output_locale` も `en` にする。別に決めるための `init --output-locale` を追加した。
- 個票の章を、すべての種類で日本語と英語のどちらの名前でも指せる。
- 利用リポジトリに雛形を日本語版だけ取り出してある場合は、`en` でもその日本語版を使う。

### 5.5. README と Quick Start を直す案

文書は直していない。

- 英語の README と Quick Start の `npx specdojo init` に `--kata-locale en` を付ける。付けないと日本語の設定になる。
- 英語の Quick Start にある質問の例は、いまの対話（provider とニックネームの 2 問）と違い、`Kata language (ja / en) [ja]:` の文も古い。例を直し、`--kata-locale` が `output_locale` も決めることと `--output-locale` を書く。日本語版にも同じ説明を足す。
- README は `init` の後に `init --exec --provider claude --project prj-0001` を実行する。コードを読むと、すでにある設定は書き換えないので project が設定に入らない。今回の変更の前からの動きで、実行しては確かめていない。`config init --project` を使う手順へ直すことを検討する。
- `cli:docs/en/index.md` の「CLI はまだ日本語の型を使う」という趣旨の文を直す。

### 5.6. 残課題

- 端末での対話の `init` は provider とニックネームだけを聞き、言語を聞かない。英語にするには `--kata-locale en` が要る。言語の質問を足すと `ja` の画面の流れが変わり完了条件に反するので、足していない。足すかどうかの判断が要る。
- 作業中に作った `tmp/edit-7sf1.py`（この worktree の project 側、未実行）を消せなかった。削除が要る。

## 6. 関連ドキュメント

- [[prj-0001:pjr-cyhr-i18n-docs-and-kata]]
- [[prj-0001:pjr-3r7v-kata-locale-setting]]
- [[prj-0001:pjr-e83h-output-locale-name]]
- [[prj-0001:pjr-wey8-skill-output-locale]]
- [[specdojo:specdojo-config-reference]]
- [[specdojo:command-reference-setup]]
- [[specdojo:command-reference-register]]
- [[specdojo:command-reference-orchestrator]]
