---
specdojo:
  id: prj-0001:xep-pjr-hwrm-20261218t113121z-0b9cb18a
  type: exec-plan
  rulebook: none
  task_id: PJR-HWRM
  name: "登録簿の一覧の作成が、他の project の項目が見つからないだけで止まらないようにする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-HWRM 登録簿の一覧の作成が、他の project の項目が見つからないだけで止まらないようにする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-HWRM「登録簿の一覧の作成が、他の project の項目が見つからないだけで止まらないようにする」に対応する。

register build が `derived\_from`・`depends\_on` の他の project の項目を、その project の統合ブランチだけで探し、見つからないとエラーで止まる。同期ブランチも読み、一覧の作成では警告にとどめる。0.19.0 に入れる。

## 2. 対象項目

- `id`: PJR-HWRM
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: _TODO_
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-hwrm-cross-project-ref-build-warning.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-HWRM/20261218T113121Z-0b9cb18a/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-18 の朝、specdojo-specdojo の Publish project documents site（run 50172098418）が register build --project prj-0002 で止まった。prj-0002 の PJR-C3PG の `derived_from` prj-0001:PJR-W2F6 が見つからないというエラー。
- W2F6 は 12/17 20:20 に起票され、GitHub では project/prj-0001/sync/register にあるが、workflow が読む project/prj-0001/develop には未 push。
- 調べた事実: src/register/derivation.ts の configuredItemIds は、同じリポジトリの別の project を統合ブランチ（refs/heads）だけで探し、見つからないとエラーにする。`external_projects` は existingRegisterRefs で統合ブランチと同期ブランチ（ローカルと remote-tracking）の和を読み、読めないときは警告にする。`depends_on`（src/register/dependency.ts）も同じ形。
- 利用者（indie）の依頼: どちらで直すかを調べ、直す作業を todo として起票する。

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

## 再開の指示（2026-12-18T11:42:29.395Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証で `tests/src/register/dependency.test.ts` の「rejects invalid dependencies: unknown project unknown」が落ちた。設定に無い project ID（`external_projects` にも無い）は打ち間違いか設定の誤りなので、`register build` でもこれまでどおりエラーにする。警告に下げるのは、設定にある別の project の項目が見つからない・読めない場合だけ。`derived_from` も同じ扱いにし、この区別の単体テストを足す。既存のテストの期待は変えない。

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0001/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
