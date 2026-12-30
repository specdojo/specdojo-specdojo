---
specdojo:
  id: prj-0001:pjr-a623-run-records-usage-survey
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-30T00:54:02Z"
  block_reason: "no product changes in cli although the plan targets it; executor reported complete; next: specdojo exec run --register PJR-A623 --worktree --resume --resume-from executor (add --executor-by `<nickname>`…"
  derived_from:
    - PJR-KFGX
  depends_on:
    - PJR-KD66
  read_only: true
---

# PJR-A623 実行のログ・計測・古い記録を読み書きする箇所を洗い出し、軽くする直し方の案を作る

## 1. 概要

PJR-KFGX の最初の段。コードは変えず、何が読んでいるかと、外したときの影響、直し方と分け方の案を個票に書く

## 2. 入力

- 決めたことは PJR-KD66 にある。ログと計測は Git に入れず、項目が閉じて 7 日で手元から消す。計画・結果・証跡・状態の記録は、項目が閉じて 7 日でツリーから外す。閉じていない項目の分は残す
- 対象は `cli:src/`・`cli:tools/`・`cli:packages/` のコードと、配布する設定・job・routine・ガイド。文字列の検索では、`cli:src/shared/run-records.ts`・`cli:src/exec/evidence.ts`・`cli:src/exec/watch-scan.ts`・`cli:src/exec/validate-records.ts`・`cli:src/dashboard/exec-records.ts`・`cli:src/exec/register-resume.ts` などが出た
- `post-integration.log` と `execution/runs/job/` は、すでに Git の対象外にしている。その書き方と残し方が手本になる
- 作業ツリーの中で書いたログは、Git の対象外にすると作業ツリーと一緒に消える
- ダッシュボードの実行の一覧は、計画と結果のファイルを読んでいる。直近の分だけの一覧にする案がある

## 3. 完了条件

- 個票の対応結果に、`executor.log`・`integrate.log`・親の検証のログ・`parent-validation-metrics.jsonl` を書く箇所と読む箇所の一覧があり、読む目的と、無いときの動きが、コードの場所つきで書いてある
- 同じく、終わった実行の `plan.md`・`result.md`・`evidence.json`・`pipeline-state.json` を読む箇所の一覧があり、7 日より前の記録が無いと結果が変わるものを分けてある
- schedule のタスクと job の実行、trial、CBT の実行の記録を、同じ決まりで扱えるかが書いてある
- 失敗の原因と検証ごとの所要時間について、証跡に今あるものと、足りないものが書いてある
- 直し方の案が 1 つ以上あり、利点・懸念・勧める案・互換への影響・作業の分け方（順番に取り込める todo の単位）が書いてある。すでに記録を Git に入れている利用者の移し方も含む
- 確かめたことと推測を分けて書いてある
- `specdojo-cli` のファイルを変えていない

- 直し方の案は、次の 2 つを分けて比べてある
  - ログと計測を Git に入れない: どの利用者にも効く既定の動きにする
  - 終わった実行の記録をツリーから外す: 要る利用者は少ない見込みのため、既定では動かない小さなコマンドにとどめる（indie の指摘、2026-12-30。prj-0001 の commit の多さは特殊で、v1.0.0 の後は減る見込み）。作らずに既存の Git の操作だけで済ませる案も比べる

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | ログと計測を読み書きする箇所を洗い出す | DEV  | open | -    |
| 2   | 終わった実行の記録を読む箇所を洗い出す | DEV  | open | -    |
| 3   | 直し方の案と作業の分け方をまとめる     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
