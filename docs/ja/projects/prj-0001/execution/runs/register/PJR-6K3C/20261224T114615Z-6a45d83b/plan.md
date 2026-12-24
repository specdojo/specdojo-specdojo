---
specdojo:
  id: prj-0001:xep-pjr-6k3c-20261224t114615z-6a45d83b
  type: exec-plan
  rulebook: none
  task_id: PJR-6K3C
  name: "理解の負債と cognitive debt・intent debt の関係を philosophy に書く"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-6K3C 理解の負債と cognitive debt・intent debt の関係を philosophy に書く

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-6K3C「理解の負債と cognitive debt・intent debt の関係を philosophy に書く」に対応する。

英語圏の読者が近い言葉との違いを読み取れるように、specdojo-philosophy に cognitive debt と intent debt との関係を足す。0.20.0 の公開の後に行う

## 2. 対象項目

- `id`: PJR-6K3C
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: _TODO_
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-6k3c-debt-terms-relation.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-6K3C/20261224T114615Z-6a45d83b/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 用語は comprehension debt のままとする（indie、2026-12-24）
- 0.20.0 は 2026-12-24 に公開したので、着手してよい（indie、2026-12-24）
- オーケストレーターが原文のページを取得して確かめた引用を使う。executor は web を読まなくてよい
- Addy Osmani「Comprehension Debt - the hidden cost of AI generated code」（2026-03-14、<https://addyosmani.com/blog/comprehension-debt/>）: "It's called comprehension debt or cognitive debt."、"Comprehension debt is the growing gap between how much code exists in your system and how much of it any human being genuinely understands."
- Margaret-Anne Storey「From Technical Debt to Cognitive and Intent Debt: Rethinking Software Health in the Age of AI」（2026-03-23 投稿、<https://arxiv.org/abs/2603.22106>）の要旨: cognitive debt は "the erosion of shared understanding across a team"、intent debt は "the absence of externalized rationale that developers and AI agents need to work safely with code"。本文の PDF は読めていないので、要旨の範囲だけを書く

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
