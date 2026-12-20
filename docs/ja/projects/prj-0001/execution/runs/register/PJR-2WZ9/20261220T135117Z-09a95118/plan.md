---
specdojo:
  id: prj-0001:xep-pjr-2wz9-20261220t135117z-09a95118
  type: exec-plan
  rulebook: none
  task_id: PJR-2WZ9
  name: "オーケストレーターの skill のリファレンスを作る"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-2WZ9 オーケストレーターの skill のリファレンスを作る

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-2WZ9「オーケストレーターの skill のリファレンスを作る」に対応する。

配っているオーケストレーターの skill を、名前・呼ばれる条件・扱う範囲・置き場・配る provider の表で示すリファレンスを作る。

## 2. 対象項目

- `id`: PJR-2WZ9
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-26
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-2wz9-skill-reference.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-2WZ9/20261220T135117Z-09a95118/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- indie の判断（2026-12-20）: orchestrator 用の skill のリファレンスが必要。reference は事実の表、使い方は技のガイドに分ける。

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

## 再開の指示（2026-12-20T13:56:44.362Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 前回はリファレンスと導線を書き終えたが、`docs:build` を確かめられないため incomplete と報告した。`docs:build` は完了条件のとおり親の runner の検証で通すもので、executor が流す必要はない。書いた内容を見直し、`npm run lint:md` が通れば、`docs:build` は親の検証に任せると申し送りに書いて completed で終える。

## 再開の指示（2026-12-20T14:03:31.423Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の `lint:fm:changed` が `skill-reference.md` の冒頭で 2 件止めた。H1 の直後に英語名の 1 行（例: `Skill Reference`）と、導入ブロック（太字の `**対象範囲**`・`**ここで引けるもの**`・`**詳細の参照先**` とそれぞれの箇条書き）が要る。形は同じフォルダの `approach-reference.md` の冒頭に合わせる。直したら cli で `npm run lint:fm:changed` と `npm run lint:md` を通して completed で終える。ほかの書いた内容は保つ。

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
