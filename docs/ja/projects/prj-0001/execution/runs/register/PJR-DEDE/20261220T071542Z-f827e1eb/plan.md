---
specdojo:
  id: prj-0001:xep-pjr-dede-20261220t071542z-f827e1eb
  type: exec-plan
  rulebook: none
  task_id: PJR-DEDE
  name: "意図して残した配布ファイルの違いを記録できず、doctor が原本との違いを出し続ける"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-DEDE 意図して残した配布ファイルの違いを記録できず、doctor が原本との違いを出し続ける

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-DEDE「意図して残した配布ファイルの違いを記録できず、doctor が原本との違いを出し続ける」に対応する。

update --files-only・doctor は、利用者が理由をもって残した手直し（共有の settings・opencode の agent など）を、古い写しと同じく原本との違いとして示し続ける。意図して残したことを記録し、本当に古い写しだけを知らせる手段がほしい。

## 2. 対象項目

- `id`: PJR-DEDE
- `type`: issue
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-24
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-dede-distributed-files-keep-local-edits.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-DEDE/20261220T071542Z-f827e1eb/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 現象（prj-0002、0.19.0、2026-12-20）: 配ったファイルを 0.19.0 の原本に揃えたあと（prj-0002 の 9622bed79）、doctor が『[!!] distributed files 8 file(s) differ from specdojo 0.19.0 (0 unchanged since distributed, 0 edited locally, 8 of unknown origin)』を出し続ける。中身は prj-0001 と共有する手直しとして残すと決めた .specdojo/claude/settings.edit・report・review.json と .opencode/agents/ の executor・reporter・review-executor、および足さないと決めた settings.orchestrator.json と copilot の snippet 2 つ。
- 困ること: 意図して残したものと本当に古くなった写しが同じ表示に混ざり、次の版で原本が変わっても気づきにくい。prj-0001 でも同じ表示になるはず（共有の手直しは同じ）。
- 望む形の例（prj-0001 で決める）: (a) update --files-only で写しごとに『手元の版を残す』を選ぶと distributed-files.json にその時の手元の hash と版を記録し、以後は原本か手元の版が変わったときだけ知らせる、(b) 『足さない』と決めた新しいファイルも記録して not in this repository を出さない。
- 担当と期限は prj-0001 の側で決める。
- 仕分け（2026-12-20、specdojo-orchestrator）: 優先度の案は medium（今は medium）。理由: prj-0002 からの issue。prj-0001 の doctor でも同じ表示（9 files differ、うち 8 は出どころ不明）が出ている。受け付けて着手する。担当 DEV・期限 2026-12-24（indie）。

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

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
