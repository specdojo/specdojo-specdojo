---
specdojo:
  id: prj-0001:xep-pjr-qf2v-20261223t223058z-78d1a628
  type: exec-plan
  rulebook: none
  task_id: PJR-QF2V
  name: "きぬやの会計の完成例の、文書の間の食い違い 12 件を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-QF2V きぬやの会計の完成例の、文書の間の食い違い 12 件を直す

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-QF2V「きぬやの会計の完成例の、文書の間の食い違い 12 件を直す」に対応する。

一式を通して読んで見つかった食い違いを直す。6 件は直す先が決まっていて、6 件は indie の判断を受けてから直す

## 2. 対象項目

- `id`: PJR-QF2V
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2027-01-05
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-qf2v-kinuya-set-contradictions.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-QF2V/20261223T223058Z-78d1a628/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 食い違いの内容は PJR-XDH9 の対応結果「きぬやの会計の一式で試した結果」の C-01〜C-12 にある
- C-01: 否決のときは、次の月の照合の後に判定し直す。同じ月の直しのファイルは 1〜11 月では使わない。
- C-02: 営業日の無い月のつけ残高は、前の営業日の締め後の残高と比べる。
- C-03: つけ残高は、販売管理も帳簿も月の末日の残高で比べる。最終営業日より後の休業日につけの締めがあれば、それも含める。
- C-08: 営業日の暦は、2027 年 1 月分を入れる仕事を移行計画に、毎月の分を入れて直す仕事を月次の業務（P-01）に置く。
- C-09: 現金の預け入れと、店主の家計への引き出しは、店主がクラウド会計サービスに直接入力する。橋渡しの範囲外と明記する。事実の台帳の M-04 も、この答えに合わせる。
- C-10: 年度の境目の動きは、機能としては範囲に含め、2027 年 7 月以降の運用だけを範囲の外とすると明記する。受入条件 BAC-07・BAC-09 は残す。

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

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
