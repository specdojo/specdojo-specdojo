---
specdojo:
  id: prj-0001:xep-pjr-1d7y-20261213t120937z-304f697f
  type: exec-plan
  rulebook: none
  task_id: PJR-1D7Y
  name: "Contract-Based Testing の型の kata ドメインと strategy・schedule を用意する"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-1D7Y Contract-Based Testing の型の kata ドメインと strategy・schedule を用意する

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-1D7Y「Contract-Based Testing の型の kata ドメインと strategy・schedule を用意する」に対応する。

PJR-878A の決定と cbt-policy（PJR-94D8）に沿って、契約一覧・契約の整合性の確認・smoke・テストの実装の 4 種類の新しい型と cbt-policy の recipe・template を作る schedule（track kata-contract-testing）を、成果物カタログと strategy から用意する

## 2. 対象項目

- `id`: PJR-1D7Y
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-15
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-1d7y-kata-contract-testing-schedule.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-1D7Y/20261213T120937Z-304f697f/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- PJR-878A の決定と、土台の型 cbt-policy（cli の feature/kata、rulebook 100・sample 98）の定義・用語・段に従う。新しい型の ID は `cbt-<term>` で並べる（94D8 の申し送り）
- 利用者の判断（2026-12-13、indie）: 土台は todo、残りの型は schedule で作る。rate limit に余裕があるので一気に進める。cli の変更は feature/kata へ統合する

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

## 再開の指示（2026-12-13T14:14:43.868Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 新しい 4 種類の型の rulebook（cbt-contracts・cbt-consistency・cbt-smoke・cbt-test-code、いずれも draft）は todo（C10Q・VKKV・JND2・6M34）で作り、cli の develop へ取り込んだ（d567fda）。cli の作業ツリーを統合先に合わせれば catalog validate の宣言した rulebook の実在の検査は通るはず。strategy から rulebook を作る段（040）を外し、新しい型は sample を作る → recipe を作る → template を作る → 型の grade → review、cbt-policy は recipe と template の段だけにして、schedule build で track を作り直す。sample の段の説明には、rulebook はこの段で変えず、直すべき点は変更案として result に書くことを入れる。catalog validate・exec validate・validate:schema・lint:md を通す

## 再開の指示（2026-12-13T14:27:08.067Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 前回の作業（strategy から 040 を外し track を 18 タスクで作り直した）は作業ツリーに残っている。止まった理由の catalog validate の pm-quality-management-plan の error は、PJR-SV9H で develop を直した（depends_on に成功基準・受入基準を足した）。作業ツリーを統合先に合わせた後、catalog validate・exec validate・validate:schema・lint:md が通ることを確かめ、残りの差分があれば直して完了する。strategy と track の中身は変えなくてよい

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0001/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
