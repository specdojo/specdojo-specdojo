---
specdojo:
  id: prj-0001:xep-pjr-wqpf-20261220t143347z-6b5c525a
  type: exec-plan
  rulebook: none
  task_id: PJR-WQPF
  name: "README の始め方が今の init と版の上げ方に合っていない"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-WQPF README の始め方が今の init と版の上げ方に合っていない

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-WQPF「README の始め方が今の init と版の上げ方に合っていない」に対応する。

README.ja.md の手順 2 は init で exec に y を選ぶと書くが、今の対話の init は provider とニックネームの 2 問だけで exec は有効にならない。版の上げ方も README は specdojo update、Quick Start は @specdojo/update と食い違う。英語版の前に直す。

## 2. 対象項目

- `id`: PJR-WQPF
- `type`: issue
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-26
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-wqpf-readme-quick-start-alignment.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-WQPF/20261220T143347Z-6b5c525a/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 外部のレビュー（ChatGPT による 0.19.1 のリリースレビュー、2026-12-20）の改善提案。オーケストレーターが cli の develop の実物と照らし合わせて当たっていると確かめ、indie が起票を承認した。
- 確かめたこと: src/init/init.ts の collectInitAnswers は --project・--yes が無いとき provider と nickname だけを聞き、exec は --exec が無ければ無効。Quick Start は init --exec を案内しており正しい。README の手順 6 の exec run は agent の設定が無く止まる見込み（未確認）。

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

## 再開の指示（2026-12-20T14:50:21.755Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- README の手順の通しの確かめ（一時的な作業場所での `init` から `exec plan` まで）は、取り込みの後にオーケストレーターが行う。executor は行わなくてよく、行えないことを理由に incomplete にしない。`catalog validate` は完了条件に無いので不要。README の直しを見直し、cli で `npm run lint:md` が通れば completed で終え、通しの確かめはオーケストレーターに任せると申し送りに書く。

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
