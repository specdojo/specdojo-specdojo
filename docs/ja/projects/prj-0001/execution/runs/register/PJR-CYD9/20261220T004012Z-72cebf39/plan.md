---
specdojo:
  id: prj-0001:xep-pjr-cyd9-20261220t004012z-72cebf39
  type: exec-plan
  rulebook: none
  task_id: PJR-CYD9
  name: "orchestrator attach が受信箱の項目（PJR-DYYZ）を検知しても通知を入れなかった"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-CYD9 orchestrator attach が受信箱の項目（PJR-DYYZ）を検知しても通知を入れなかった

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-CYD9「orchestrator attach が受信箱の項目（PJR-DYYZ）を検知しても通知を入れなかった」に対応する。

2026-12-20 08:43 に prj-0002 から起票された PJR-DYYZ（受信箱）について、prj-0001 のオーケストレーターの会話に orchestrator attach の [specdojo] の通知が 1 時間以上入らなかった。検知までは動いていると見られ、差し込みの段で止まっている疑いがある。原因を調べて直す。

## 2. 対象項目

- `id`: PJR-CYD9
- `type`: issue
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-24
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-cyd9-attach-notice-not-injected.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-CYD9/20261220T004012Z-72cebf39/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 事実: attach は 2026-12-18 22:16 に開発版の specdojo（cli の作業ツリーの dist）から --provider claude・--notify の既定（requests）で起動した。子の claude は 2.1.349。監視の子プロセス（attach-watch-process）は同じ PID のまま動き続け、CPU を使っている（確認が回っていると見られる）。
- 事実: 起動の時点に近い cli（4165f50）をビルドし、register changes --project prj-0001 --only requests --no-ack を流すと PJR-DYYZ を受信箱 1 件と数えた。検知は正しい。
- 事実: 監視が失敗すると attach は子プロセスを止めて通知を打ち切るが、子は生きている。前回の通知（2026-12-19 14:40、PJR-01H2 の受信箱）は裏のタスクの実行中にも届いていた。
- 原因の候補（推測）: (1) 待ち受けの見分けの型は claude 2.1.348 の録りで確かめたもので、2.1.349 の画面と合わず待ち受けと見なされない。(2) 入力欄に打ちかけの文字があり、差し込みを控えた。(3) 動いている attach は PJR-30PQ（版の変化で監視を起動し直す）より前のコード。
- attach は誤りを端末の標準エラーにだけ出すため、オーケストレーターからは見えない。端末に register watch failed などの行が出ていないか、待ち受けの最下行に shift+tab to cycle があるかは indie に見てもらう。
- 通知から develop への取り込みは仕様の外（attach は sync のリモート追跡の ref だけを更新し、develop へは register branch-merge か exec の自動の取り込みで入る）。この issue の範囲は通知が入らないことだけ。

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
