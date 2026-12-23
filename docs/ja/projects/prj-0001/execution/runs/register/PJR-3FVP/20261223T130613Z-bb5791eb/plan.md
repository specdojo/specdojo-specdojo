---
specdojo:
  id: prj-0001:xep-pjr-3fvp-20261223t130613z-bb5791eb
  type: exec-plan
  rulebook: none
  task_id: PJR-3FVP
  name: "agent への指示書と計画書の言語を output\\_locale で選び、英語の計画書も runner が読めるようにする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-3FVP agent への指示書と計画書の言語を `output\_locale` で選び、英語の計画書も runner が読めるようにする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-3FVP「agent への指示書と計画書の言語を `output\_locale` で選び、英語の計画書も runner が読めるようにする」に対応する。

英語の設定でも exec plan の計画書と agent への指示が日本語になる。`output\_locale` が en のときに英語の雛形を使い、runner が英語の見出しと文も正しく読めるようにする

## 2. 対象項目

- `id`: PJR-3FVP
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-31
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-3fvp-exec-instructions-locale.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-3FVP/20261223T130613Z-bb5791eb/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-23 に indie が、0.19.3 を出さずに 0.20.0 を目指し、agent への指示書も 0.20.0 で英語にすることを承認した
- exec の雛形は CLI の版と対になる資源で、いまは `kata_locale` でも切り替わらない（cli の src/shared/template-resolution.ts）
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

## 再開の指示（2026-12-23T14:06:35.043Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証で落ちたのは次の 2 つ。本体の実装は正しいので、作り直さない。
  1 つ目は文書の検査（翻訳の構造）。英語の見出しへの wikilink を誤りとする検査の不具合で、オーケストレーターが統合先のブランチで直した。対応は要らない。
  2 つ目は結合テスト `tests/src/exec/exec-run-locale.integration.test.ts` の 2 件。オーケストレーターが流して原因を確かめた。模擬の agent が common conventions missing from agent prompt の誤りで止まっている。模擬の agent（`tests/src/exec/register-pipeline-e2e-fixture.ts` が作る fake-agent.mjs）が、共通規約の見出しを日本語だけで探しているため、英語の規約を渡すと見つけられない。模擬の agent が日本語と英語のどちらの見出しも受けるようにする。検査そのものは外さない。英語の設定のテストでは、英語の規約が渡っていることも確かめる。同じ模擬の agent のほかの判定に日本語だけの語があれば、合わせて直す。
  この 2 件のほかは変えない。統合先のブランチには、その後に YAML の雛形の英訳（PJR-SPYN）が入り、`src/shared/template-resolution.ts` と `docs/en/specdojo` に変更がある。重なる所は、両方の働きを残す。
  統合先との同期で、`docs/en/specdojo/references/specdojo-config-reference.md` の原文のハッシュ値だけが衝突したため、オーケストレーターが統合先の値にそろえた。同期の後の日本語版の本文から計算し直した値に直す。本文は、両方の変更が残っていることを確かめる。

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
