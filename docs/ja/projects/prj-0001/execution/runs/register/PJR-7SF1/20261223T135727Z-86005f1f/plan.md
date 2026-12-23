---
specdojo:
  id: prj-0001:xep-pjr-7sf1-20261223t135727z-86005f1f
  type: exec-plan
  rulebook: none
  task_id: PJR-7SF1
  name: "英語の設定で個票を英語の雛形から作り、init で選んだ言語を CLI の文にも使う"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-7SF1 英語の設定で個票を英語の雛形から作り、init で選んだ言語を CLI の文にも使う

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-7SF1「英語の設定で個票を英語の雛形から作り、init で選んだ言語を CLI の文にも使う」に対応する。

`output\_locale` が en でも個票が日本語の雛形から作られ、init で英語を選んでも `output\_locale` が設定されない。0.20.0 の英語の利用者が日本語の個票を受け取らないようにする

## 2. 対象項目

- `id`: PJR-7SF1
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-31
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-7sf1-ticket-template-locale.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-7SF1/20261223T135727Z-86005f1f/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- PJR-3R7V で、個票の雛形の言語の切り替えは PJR-CYHR で扱うと決めて日本語に固定した。英語の雛形は用意できたので切り替える
- 2026-12-23 に PJR-WEY8 の案を確かめたときに見つかった
- 言語の選び方は PJR-E83H の決定（`output_locale`、最上位、既定は ja）に従う

## 3. 進め方

1. 個票（存在する場合）を読み、目的・完了条件・制約を把握する。登録簿の一覧は大きいため読まない。
2. 個票に完了条件がある場合はそれを作業の基準にする。無い場合はタイトルと説明から完了条件の仮説を立て、記録する。pipeline では個票の対応結果と executor の報告の `handoff` に書き、result を直接書ける実行形式では result に明記する。
3. 関連する成果物・設計書・実装を確認し、対象ファイルを特定して変更する。
4. 個票が存在する場合は、個票の作業内容・対応結果セクションを実施内容で更新する。作業内容の表は、各行の状態とメモを実績に合わせる。終えた行は状態を `done` にし、`_TODO_` を残さない。executor が実行できない行（grade の起動など）は状態を `open` のまま残し、その理由をメモに書く。理由のない `done` 以外の行や `_TODO_` の残る行があると、post-review と `register close` は完了にしない。
5. 個票の完了条件が result への記載を求める場合、pipeline の executor は個票の対応結果と報告の `handoff` の両方に書く。reporter と runner が result の申し送りへ反映する。executor は result を直接編集しない。
6. 判断に迷う箇所は _TODO_ / _ASSUMPTION_ で残し、根拠と次のアクションを記録する。pipeline では個票の対応結果と報告の `handoff` に書き、result を直接書ける実行形式では result に書く。

### grade result から展開された finding

- なし

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを記録する。pipeline では個票の対応結果と報告の `handoff` に書き、result を直接書ける実行形式では result に書く。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

## 4. 完了手順

1. 「進め方」に従って対応を完了する。
2. 共通規約に従って、必要な整形・静的検査を実行する。
3. result に実施内容・変更ファイル・申し送りを記入する。pipeline では executor は実施内容・変更ファイル・検証結果を報告し、申し送りを `handoff` に記載する。reporter と runner が result を記入する。これはタスク完了に必須であり、_TODO_ を残したまま終了しない（詳細は共通規約を参照）。
4. 登録簿（`pjr-index.md`）の行と個票のステータス項目は変更しない。状態遷移（review / close など）は runner と人間が行う。

## 5. 異常終了の条件

- 前提不足・対象ファイル不明・静的検査未解消の場合は異常終了する（終了コード 1）。
- 標準エラー出力に理由を出力する（例: `blocked: <reason>; need=<next action>; ref=<path>`）。
- agent 自身は登録簿の状態を変更せず、終了コードと標準エラー出力で runner に結果を返す。

## 再開の指示（2026-12-23T14:37:55.402Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証で落ちたのは `tests/src/notice/notice.integration.test.ts` の英語の設定のテスト 1 件だけ。原因は、テストの準備が日本語の雛形（`docs/ja/specdojo/templates`）だけを試しのリポジトリに写しているため、取り出した日本語版が優先されたことである。本体は決めたとおりに動いているので変えない。テストの準備で英語の雛形も写すように直す。
  統合先と同じ段落を変えていたため、オーケストレーターが次の 2 か所を統合先の文に合わせた。両方の変更が残るように書き直す。
  1. `docs/ja/specdojo/references/command-reference-setup.md` の「rulebook / standard / recipe / sample / template は、」で始まる段落。最後の部分を「登録簿の個票・一覧・派生ビューと成果物カタログの索引の template は、`kata_locale` ではなく `output_locale` で選んだ言語を使います。plan・result の雛形（`exec-templates`）の言語も `output_locale` で選びます。」にし、個票は `ja` を使うという文を消す。
  2. `docs/en/specdojo/references/command-reference-setup.md` の同じ段落。最後の部分を「The templates of the register tickets, the register list, its derived views, and the index of the deliverable catalog use the language selected with `output_locale`, not `kata_locale`. The language of the templates for plans and results (`exec-templates`) is also selected with `output_locale`.」にする。
  そのうえで、`docs/en/specdojo/references/command-reference-setup.md` と `docs/en/specdojo/references/specdojo-config-reference.md` の `source_hash` を、いまの日本語の原文から計算し直す。
  対話の `init` で言語を聞くかどうかは indie に確かめるので、残課題のままでよい。

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
