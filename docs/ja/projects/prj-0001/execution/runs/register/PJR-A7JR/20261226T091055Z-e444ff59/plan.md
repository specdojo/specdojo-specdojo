---
specdojo:
  id: prj-0001:xep-pjr-a7jr-20261226t091055z-e444ff59
  type: exec-plan
  rulebook: none
  task_id: PJR-A7JR
  name: "裏の処理が動いている間、orchestrator attach が待ち受けを見分けられず通知が入らない"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-A7JR 裏の処理が動いている間、orchestrator attach が待ち受けを見分けられず通知が入らない

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-A7JR「裏の処理が動いている間、orchestrator attach が待ち受けを見分けられず通知が入らない」に対応する。

claude の画面の最下行が、裏の shell や agent があると shift+tab to cycle でなく ↓ to manage になる。attach は前者だけを待ち受けの目印にするため unknown と判断し、更新の通知も依頼の通知も入らない

## 2. 対象項目

- `id`: PJR-A7JR
- `type`: issue
- `priority`: high
- `owner`: DEV
- `due`: 2027-01-05
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-a7jr-attach-idle-background-footer.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-A7JR/20261226T091055Z-e444ff59/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の報告（2026-12-26）: prj-0002 から prj-0001 へ起票したが、prj-0001 に通知が届かない
- 確認（2026-12-26 17:54、attach の状態ファイル）: waiting は kind が update、since が 2026-12-25T15:14:39Z、reason が unknown。`last_injected_at` は null で、2026-12-24T12:55:41Z の起動から一度も入っていない。監視そのものは running で、エラーは無い
- 確認: そのときの画面の最下行は「⏵⏵ auto mode on · 4 shells · ← 1 agent · ↓ to manage」。src/orchestrator/attach-idle.ts の `CLAUDE_PROMPT_BOX` は、入力欄の下に「shift+tab to cycle」がある行を求める
- 確認: register changes --only requests --no-ack は依頼 4 件（26KJ・F7A7・KYX0・V0CG）を出し、検出はできている。同じときに prj-0002 の attach は通知を入れられていた
- 確認: 型を確かめた版は claude 2.1.348、CLI の claude --version は 2.1.358。動いている会話の版は確かめていない
- 未確認: shell が終わって agent の表示だけが残るときの最下行。裏の処理中に通知を入れてよいか（待ち受けと処理中の見分け）も、直すときに決める
- 回避: 相手の会話で register changes --project prj-0001 --only requests を読むよう頼む。担当と期限は未定
- 利用者の方針（2026-12-26）: 裏で shell や agent が動いている間も、通知は届くほうがよい。最下行が `↓ to manage` でも、入力欄があり待ち受けなら通知を入れる。待つのは、AI が応答を処理している間・承認の確認中・入力の書きかけがある間だけとする
- 仕分け（2026-12-26、specdojo-orchestrator）: 理由: 依頼に気づけない不具合で、方針は indie が決めている。優先度は high のまま着手する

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

`共通規約 sha256:e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b` `docs/ja/projects/prj-0001/execution/conventions/e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b.txt`
