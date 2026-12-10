---
specdojo:
  id: prj-0001:xep-pjr-3kwm-20261210t114050z-ff84ea8e
  type: exec-plan
  rulebook: none
  task_id: PJR-3KWM
  name: "プロダクトへの commit の本文に変更の理由を書けるようにする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-3KWM プロダクトへの commit の本文に変更の理由を書けるようにする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-3KWM「プロダクトへの commit の本文に変更の理由を書けるようにする」に対応する。

exec run --register がプロダクトのリポジトリへ積む commit は、1 行目が `commit\_subject\_template`、本文が Refs: の行だけで、上流へ PR を出すプロジェクトでは利用者が push の前に毎回本文を書き直している。commit の本文に変更の理由を入れられるようにし、上流の PR にそのまま出せる形にする

## 2. 対象項目

- `id`: PJR-3KWM
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-3kwm-product-commit-body.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-3KWM/20261210T114050Z-ff84ea8e/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 依頼（2026-12-10、上流へ PR を出しているプロジェクトから）: commit の本文に変更の理由を入れたい。案は、reporter が result から本文を書く、個票に本文の節を置く、など。上流の PR（<https://github.com/naoji3x/OpenFisca-Japan-specdojo/pull/518>・#519）で毎回起きている
- 利用者の判断（2026-12-10）: Refs: の行を出さない選択は作らない。Refs: は項目とプロダクトの変更を結びつけ、流し直しの数え方（countPriorItemCommits）と追跡が頼っているため残す。本文は上流の読み手に通じる言葉で書き、登録簿の ID は Refs: の行だけに置く
- 利用者の判断（2026-12-10）: 本文の出どころは executor の報告に足す欄とする（変えた中身を一番知っているため）。reporter は機械的な result で省かれることが多く、個票の節は毎回人が書く手間が残るため採らない
- 今の作り: cli:src/exec/register-product-message.ts。関連: PJR-BNMV（プロダクトの commit とブランチの形を選べるようにした）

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

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0001/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
