---
specdojo:
  id: prj-0002:xep-pjr-kf5f-20261219t145102z-2ccee5cf
  type: exec-plan
  rulebook: none
  task_id: PJR-KF5F
  name: "0.19.0 に合わせて LP の導入手順と機能案内を更新する"
  mode: edit
  status: ready
  project_id: prj-0002
  origin: register
  owner: DEV
---

# Edit Plan: PJR-KF5F 0.19.0 に合わせて LP の導入手順と機能案内を更新する

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-KF5F「0.19.0 に合わせて LP の導入手順と機能案内を更新する」に対応する。

prj-0001 の PJR-1Y83 の照合で見つけた 4 点（GetStarted の init の手順、NextSteps の Quick Start の紹介、RegisterTypes の note、Roadmap・ToolFit の型と品質評価の準備中の表現）を 0.19.0 に合わせて直し、公開する。

## 2. 対象項目

- `id`: PJR-KF5F
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-24
- `個票`: `docs/ja/projects/prj-0002/controls/project-register/pjr-kf5f-lp-align-0-19-0.md`
- `result`: `docs/ja/projects/prj-0002/execution/runs/register/PJR-KF5F/20261219T145102Z-2ccee5cf/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 入力 A（`GetStarted.astro` の `initStep`、会話とコマンド両方の後続手順）: 対話式 `npx specdojo init` は provider とニックネームの 2 問だけ。オーケストレーター本文・skill・起動 script と空の `projects` を作り、ニックネームは Git 管理外の手元設定へ保存する。起動後の会話で `config init --project prj-0001 --name "LP サイト改善プロジェクト"` により project・登録簿・人の名簿を作り、exec・Dev Container・Git hook は必要時に追加する。旧説明の「exec に はい」「Dev Container の質問」「Git hook の質問」はこの対話式 init の案内から外す。コマンドだけで進める例は `npx specdojo init --yes --project prj-0001 --name "LP サイト改善プロジェクト" --provider claude --exec` にして project と agent の実行設定を先に作る。根拠: `cli:src/init/init.ts` の `collectInitAnswers` / `runInit`、[[specdojo:quick-start-guide|Quick Startガイド]] §1.1、[[prj-0001:pjr-evnr-onboarding-stages-decision|段階的オンボーディングの決定]]。起票・exec の前に必要な設定ができている順序に直す。
- 入力 B（`NextSteps.astro` の `nextLinks` と節の導入文）: 現行 Quick Start の最初の 10 分は「最初の todo を起票し、agent に 1 件流す」。question → decision → 仕様書 → change-request を 10 分で体験するガイドという紹介は置き換える。根拠: [[specdojo:quick-start-guide|Quick Startガイド]] §1.2、§3 の todo・issue・decision の例。
- 入力 C（`RegisterTypes.astro` の note の本文）: 「観測や分析を open のまま追記でき、使い終わったら結論を記して閉じられる」とする。`register close --conclusion <text>` で `done` にでき、`reopen` も可能。根拠: [[specdojo:register-operation-guide|登録簿運用ガイド]] §2.1。「終わらせず」と断定しない。
- 入力 D（`Roadmap.astro` の「作り方も、磨いていく」と `ToolFit.astro` の型と品質評価の行）: 既存の型・評定・流全体を未提供と読める「準備中」を直す。現在提供する kata の参照・作成、grade、`approach` による実行と、今後の型の整備を分けて表現する。すべての型が完成しているとは案内しない。根拠: [[specdojo:specdojo-overview-guide|全体概要ガイド]] §1.5・成果物から実行管理への展開、[[specdojo:kata-guide|型の活用ガイド]]、[[specdojo:ryu-guide|流（進め方）ガイド]]、CLI の `register add --approach`。
- 完了条件案: A〜D を反映し、会話・コマンドどちらの手順でも起票と exec に必要な設定が先に作られることを確認する。手順数を変える場合は Hero の CTA も揃える。LP の既定の検査を通し、0.19.0 の公開文書と再照合して公開する。
- 照合の基準: 公開済み LP 4b2543c（develop ac5aab4 と sections・links.ts の差分なし）と 0.19.0 向け cli develop 0bb4722。LP の 6 件の文書リンクは公開前の /next/ で 200 を確かめた（2026-12-19、prj-0001 のオーケストレーター）。公開後の ja/ の 200 はリリースの手順で確かめる。
- 期限: 0.19.0 のリリース（2026-12-24 予定）に合わせて公開する。担当は prj-0002 で決める。
- 仕分け（2026-12-19、specdojo-orchestrator）: 理由: 着手する。公開文書が 0.19.0 になり LP と食い違っているため、0.19.0 への更新の後に exec で流す（indie の承認、2026-12-19）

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

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0002/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
