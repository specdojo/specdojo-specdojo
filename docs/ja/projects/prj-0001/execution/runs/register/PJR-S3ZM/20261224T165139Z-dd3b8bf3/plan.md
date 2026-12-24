---
specdojo:
  id: prj-0001:xep-pjr-s3zm-20261224t165139z-dd3b8bf3
  type: exec-plan
  rulebook: none
  task_id: PJR-S3ZM
  name: "register の決定の記帳で、--by の人が担当のロールを持たないときに警告する"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-S3ZM register の決定の記帳で、--by の人が担当のロールを持たないときに警告する

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-S3ZM「register の決定の記帳で、--by の人が担当のロールを持たないときに警告する」に対応する。

PO が担当の question・decision を、PO のロールを持たない人の --by で close できてしまう。--by は自己申告なので止めるのではなく警告にし、意図したときだけ明示の指定で警告を消せるようにする

## 2. 対象項目

- `id`: PJR-S3ZM
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-31
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-s3zm-register-role-mismatch-warning.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-S3ZM/20261224T165139Z-dd3b8bf3/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-23、prj-0002 で collab-a（ロール BA・DEV・UX）を試しに使ったとき、owner が PO の question（prj-0002:PJR-BQAT）を --by collab-a で close する dry-run がエラーにも警告にもならなかった。実際の close は --by indie で行った
- 経緯: prj-0001:PJR-3K1X は --by を名簿と予約名に限ったが、ロールの照合は範囲に入れていない。prj-0001:PJR-ER6J で indie は exec の着手と再開ではロールとアクターを照合しないと決めた。prj-0001:PJR-36QG は「--by は自己申告で、決定者は PO といった権限を仕組みとしては強制していない」とチームでの不足に挙げている
- 利用者（indie）との会話で、止めるのではなく警告にする方向とした。--by は自己申告で別の nickname を打てば通るため、権限の担保は複数人の運用の develop の保護と Pull Request のレビューに任せ、CLI はうっかりの記帳を防ぐ役にとどめる
- 考慮すること: owner にはロールのほか人や agent の名前も書ける。PO から委任を受けて決める運用もありうる。警告の対象の遷移（close・decided など）と type の範囲、警告を消す指定の名前は受け取った側で決める
- 仕分け（2026-12-23、specdojo-orchestrator）: 優先度の案は medium（今は medium）。理由: 受け入れる。うっかりの記帳を防げる。担当は DEV、期限は 12/31（2026-12-23 に indie が決めた）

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
