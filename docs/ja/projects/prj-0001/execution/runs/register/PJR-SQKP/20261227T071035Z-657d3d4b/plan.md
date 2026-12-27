---
specdojo:
  id: prj-0001:xep-pjr-sqkp-20261227t071035z-657d3d4b
  type: exec-plan
  rulebook: none
  task_id: PJR-SQKP
  name: "監査で見つかった、統合の判定と commit の本文の問題を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-SQKP 監査で見つかった、統合の判定と commit の本文の問題を直す

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-SQKP「監査で見つかった、統合の判定と commit の本文の問題を直す」に対応する。

公開前の監査（PJR-N12P・PJR-Y2X5）で見つかった、1 件の commit での統合・commit の本文・題名の問題を、0.22.0 の公開の前に直す。

## 2. 対象項目

- `id`: PJR-SQKP
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-30
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-sqkp-audit-fixes-linear-integration.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-SQKP/20261227T071035Z-657d3d4b/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 監査の報告: PJR-N12P の対応結果（F1〜F6）と PJR-Y2X5 の対応結果（A-1〜A-3）。再現の手順がある
- 対象の変更は未公開（0.22.0 に入る）。PJR-797D・PJR-CRMQ・PJR-5VSS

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

## 再開の指示（2026-12-27T07:55:02.404Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証で 2 件だけ落ちた。実装の直しは差分を読んで確かめたので、変えない。直すのは次の 2 つだけ。1 つ目: cli の `tests/templates/commit-message-skill.test.ts` の表 `SUBJECT_RULES` に、足した指示「a commit hook may reject another form」と、skill の「独自の決まり」の行（commitlint の設定を優先すると書いた文）の対を 1 行足す。skill の本文は変えない。2 つ目: 個票の対応結果で、末尾に空白のあるインラインコード（箇条書きの記号）が markdownlint の MD038 で落ちた。記号をインラインコードで書かず「箇条書きの記号」と言葉で書く。直した後に、そのテストのファイルを流す。全件のテストは親の検証で確かめる。

`共通規約 sha256:e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b` `docs/ja/projects/prj-0001/execution/conventions/e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b.txt`
