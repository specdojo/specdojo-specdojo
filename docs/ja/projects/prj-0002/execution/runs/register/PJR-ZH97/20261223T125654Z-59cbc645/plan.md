---
specdojo:
  id: prj-0002:xep-pjr-zh97-20261223t125654z-59cbc645
  type: exec-plan
  rulebook: none
  task_id: PJR-ZH97
  name: "LP の英語版の土台を作り、Hero と Problems を試しに訳す"
  mode: edit
  status: ready
  project_id: prj-0002
  origin: register
  owner: opus-executor
---

# Edit Plan: PJR-ZH97 LP の英語版の土台を作り、Hero と Problems を試しに訳す

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-ZH97「LP の英語版の土台を作り、Hero と Problems を試しに訳す」に対応する。

LP の英語版の土台として、文言を日本語と英語の辞書に分け、部品が言語を受け取って描く仕組みと、英語のページ（`/en/`）・言語の切り替えを作る。その上で Hero と Problems の 2 節を試しに英訳し、利用者に見てもらう。残りの節の訳とレビューは、利用者の確認の後に別の項目で行う（親は [[prj-0002:pjr-z6nm-lp-english-version]]）。

## 2. 対象項目

- `id`: PJR-ZH97
- `type`: todo
- `priority`: medium
- `owner`: opus-executor
- `due`: 2026-12-31
- `個票`: `docs/ja/projects/prj-0002/controls/project-register/pjr-zh97-lp-english-trial.md`
- `result`: `docs/ja/projects/prj-0002/execution/runs/register/PJR-ZH97/20261223T125654Z-59cbc645/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-23 に collab-a が、英語版の組み立て方を「文言を言語ごとの辞書に分け、部品は言語を受け取って描く。日本語は /、英語は /en/」（案 A）に決めた。英語の部品を複製する案は、レイアウトの直しが 2 か所になり両言語がずれやすいため見送った
- 訳語は PJR-Z6NM の対応結果の訳語の一覧に従う。売り文句 12 文の訳は collab-a が確かめ済み。用語集と翻訳標準の正本は specdojo-cli の feature/v0.20.0-i18n（afe34db）にあり、この項目の executor からは見えないため、必要な訳語は一覧に書き写してある
- PJR-BQAT の決定: 英語版から文書へのリンクは当面、日本語の文書へ向けて (Japanese) と添える。LP の英語版の公開は英語の文書の公開（0.20.0 の見込み）まで待つ
- 翻訳標準の要点: 原文に足さない・削らない・要約しない。規則や約束の強さを変えない。アメリカ英語。コマンド・オプション・種類名・状態名・製品名は訳さない。売り文句は約束の中身を変えない範囲で自然な英語にしてよい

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
