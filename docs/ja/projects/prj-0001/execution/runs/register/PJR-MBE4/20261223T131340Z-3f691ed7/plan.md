---
specdojo:
  id: prj-0001:xep-pjr-mbe4-20261223t131340z-3f691ed7
  type: exec-plan
  rulebook: none
  task_id: PJR-MBE4
  name: "事実の台帳の型と、足りない事実を question に上げる決まりを作る"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-MBE4 事実の台帳の型と、足りない事実を question に上げる決まりを作る

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-MBE4「事実の台帳の型と、足りない事実を question に上げる決まりを作る」に対応する。

文書の一式を作る前に事実を書き出す型を作り、足りない事実を推測で埋めずに question に上げる決まりを置く

## 2. 対象項目

- `id`: PJR-MBE4
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: _TODO_
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-mbe4-facts-ledger-kata.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-MBE4/20261223T131340Z-3f691ed7/result.md`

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

## 再開の指示（2026-12-23T13:46:13.231Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 足りなかった原文を渡す。PJR-9NRN の台帳の漏れ 5 件は次のとおり（trial-comparison.md の「作った側の誤り」を写したもの。別ブランチは読まなくてよい）。
  A-01: 書いたこと「確認に通った todo と issue は、人の操作なしで完了になる」。実際は、統合後の確認を有効にした実行だけが対象で、動いている SpecDojo の実装を変えた場合は確認中のまま人の完了を待つ。原因: 台帳が「条件がそろえば」とだけ書き、条件を書かなかった。
  A-02: 書いたこと「確認に通った decision は確認中のまま。作業の委譲先に種類の制限がない」。実際は、実行管理が扱うのは todo・issue・change-request・question・risk だけで、epic・decision・note・handoff は実行しない。
  A-03: 書いたこと「起票に要るのは種類とタイトルだけ。起票の例外がない」。実際は、epic には track も要り、重複すれば拒否する。指定した ID の重複、値の不正、先行の循環も起票の時点で拒否する。
  A-04: 書いたこと「延期の項目に完了日時はない。完了の項目には完了日時がある」。実際は、延期は今の値を変えないので前からあれば残る。起票で完了を指定し日時を省くと、完了日時のない完了の項目ができる。
  A-05: 書いたこと「待つ理由は任意」。実際は、省けるが、空の文字列を指定すると拒否する。
  A-02〜A-05 の原因は原文に個別の記載がなく、「作る時点で気付かなかった台帳の漏れと曖昧さ」とだけある。推測で書くときは推測と分かるように書く。
  残りの作業は、対応結果の表を 5 件の行にして 1 件ずつ埋めることと、型で防げないものがあれば rulebook・recipe を直すか、防げないと書くことだけである。すでに作ったものは作り直さない。
  次の 2 点はオーケストレーターが決めた。成果物カタログの既定の雛形に台帳を足さない判断は、そのままでよい。会計の完成例の一式の based_on に台帳を足すことは、この項目では行わない。どちらも残作業として扱わず、完了の判定に含めない。

`共通規約 sha256:b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb` `docs/ja/projects/prj-0001/execution/conventions/b36f504ac76cfe48bed51bc66f04581399ca76f84c93600086057987c3420bbb.txt`
