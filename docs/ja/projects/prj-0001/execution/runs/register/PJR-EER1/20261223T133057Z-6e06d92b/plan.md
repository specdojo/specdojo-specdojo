---
specdojo:
  id: prj-0001:xep-pjr-eer1-20261223t133057z-6e06d92b
  type: exec-plan
  rulebook: none
  task_id: PJR-EER1
  name: "kill-stale-vscode.sh が、止める直前に同じプロセスかと接続を確かめ直すようにする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-EER1 kill-stale-vscode.sh が、止める直前に同じプロセスかと接続を確かめ直すようにする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-EER1「kill-stale-vscode.sh が、止める直前に同じプロセスかと接続を確かめ直すようにする」に対応する。

3 秒後の SIGKILL の前に確かめているのは PID の存在だけで、番号が使い回されると別のプロセスを止めうる。起動時刻で同じプロセスかを確かめ、SIGTERM の直前に接続も見直す

## 2. 対象項目

- `id`: PJR-EER1
- `type`: todo
- `priority`: low
- `owner`: DEV
- `due`: 2026-12-31
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-eer1-kill-stale-process-identity.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-EER1/20261223T133057Z-6e06d92b/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 0.19.2 の外部のレビュー（ChatGPT、2026-12-23）の指摘。オーケストレーターがコードと照らして当たっていると確かめ、indie が起票を承認した
- 実際の事故は確かめていない。急がない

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

## 再開の指示（2026-12-23T13:50:28.288Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の結合テストが 1 件落ちた。オーケストレーターが同じテストをくり返し流し、原因を確かめた。スクリプトは正しい。落ちた回でも、対象の 2 件に SIGKILL を送ったと表示している。テストが、SIGKILL を送った直後（プロセスが消えきる前）に生きているかを見ているため、機械が混んでいると落ちる。落ちるケースと残るプロセスは毎回違う。
  直すのは、足したテストだけにする。止まるはずのプロセスは、消えるまで短い間隔で確かめ直し、上限（10 秒くらい）を過ぎても残っていたら失敗にする。止めてはいけないプロセスは、対象が消えた後に生きていることを確かめる。固定の時間だけ眠る直し方にはしない。同じファイルの前からあるテストに同じ弱さがあれば、同じ形に直す。
  スクリプトと説明の文書は、ほかに誤りが見つからない限り変えない。個票の作業内容の表と対応結果がまだ空なので、実施内容と CHANGELOG に書く事項を埋める。

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
