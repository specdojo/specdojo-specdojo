---
specdojo:
  id: prj-0002:xep-pjr-zjkm-20261224t132455z-c1d56315
  type: exec-plan
  rulebook: none
  task_id: PJR-ZJKM
  name: "LP の残りの節を英訳し、英語のページを日本語のページと同じ構成にする"
  mode: edit
  status: ready
  project_id: prj-0002
  origin: register
  owner: opus-executor
---

# Edit Plan: PJR-ZJKM LP の残りの節を英訳し、英語のページを日本語のページと同じ構成にする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-ZJKM「LP の残りの節を英訳し、英語のページを日本語のページと同じ構成にする」に対応する。

LP の英語のページに残りの節を加え、日本語のページと同じ構成にする。対象は RegisterTypes・Faq・Collaboration・GetStarted・NextSteps・Roadmap・Closing・Supplement（ToolFit を含む）と、GetStarted が使う Tabs である。仕組みと訳し方は、試訳の [[prj-0002:pjr-zh97-lp-english-trial]] に合わせる。原文との照合のレビューは別の項目で行う（親は [[prj-0002:pjr-z6nm-lp-english-version]]）。

## 2. 対象項目

- `id`: PJR-ZJKM
- `type`: todo
- `priority`: medium
- `owner`: opus-executor
- `due`: 2026-12-31
- `個票`: `docs/ja/projects/prj-0002/controls/project-register/pjr-zjkm-lp-english-rest.md`
- `result`: `docs/ja/projects/prj-0002/execution/runs/register/PJR-ZJKM/20261224T132455Z-c1d56315/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-24 に利用者が試訳（PJR-ZH97）をこのままでよいと確かめ、英語版が日本語版より短い点を挙げた。残りの節を訳して同じ構成にする
- 公開された英語の文書（0.20.0）の題: Quick Start Guide、Register Operation Guide、CLI Command Reference、Overview Guide、Directory Layout Reference、Orchestrator Operation Guide、Documentation Editing Guide
- 公開された英語の Quick Start の対話式 init の説明: The interactive init asks only three questions: language, provider, and nickname. 承認の聞き方の言い方の例: May I apply this change? / Yes, please.
- 始め方の日本語の原文は PJR-HSWN で 3 問に直す。この項目は、その直しを specdojo-lp の develop に取り込んでから流す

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
