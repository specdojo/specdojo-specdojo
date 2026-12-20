---
specdojo:
  id: prj-0001:pjr-z195-cmdref-exec-structure
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-20T12:15:17Z"
  due_on: "2026-12-26"
  block_reason: "executor reported incomplete: 対象文書と完了条件を確認したが、章構成の変更と検証は未実施。"
  derived_from:
    - PJR-GQHB
---

# PJR-Z195 コマンドリファレンス: exec の章立てを目的とサブコマンドの小見出しで整える

## 1. 概要

command-reference-exec の章立てを、目的ごとの ## とサブコマンドごとの同じ #### の並びに整え、残りの群のファイルの見本にする。

## 2. 入力

- - indie の指摘（2026-12-20）: コマンドリファレンスは分割して良くなったが、まだ読みにくい。`###` のレベルまで使って章立てを工夫すれば読みやすくなるのでは。
  - オーケストレーターの調べ: exec の章では、サブコマンドの中に見出しが無く、`exec run` は細かい場合分け（変更範囲の予約・rate limit・agent の決め方）が先に並び、基本の使い方と例が最後にある。サブコマンドの並びも、保守用の `exec shorten-run-dirs` が先頭で、よく使う `exec run` は 8 番目。
  - 進め方（indie の承認）: exec で形を決めて確かめ、残りの 5 つの群のファイルは別の項目でそれに合わせる。

## 3. 完了条件

- 対象は cli の `docs/ja/specdojo/references/command-reference-exec.md` だけとする。ほかの群のファイルは、この項目で決めた形を見てから別の項目で直す。
- `##` を目的で分ける。例: 「実行する」（`exec plan`・`exec run`・`exec queue`・`job`・`routine`・`agent`）、「止める・見張る・再開する」（`exec stop`・`exec watch`・`exec resume`・`exec release`・`exec handoff`）、「確かめる」（`exec validate`・`exec trial`・`exec smoke`）、「記録と作業場所の保守」（`exec worktree`・`exec archive`・`exec shorten-run-dirs`・`exec move-events`）、「非推奨・内部」（`exec scaffold` など）。分け方は中身に合わせて決めてよいが、よく使うものを前に、保守・内部・非推奨を後ろに置く。
- 各サブコマンドの `###` の中を、同じ `####` の並びにそろえる。並びは「何をするか」「書式と主なオプション」「例」「詳しい動き」「終了コードと安定度」とし、当てはまらない小見出しは省いてよい。最初の段落を読めば、何をするコマンドかが分かるようにする。`exec run` のように場合分けが多いものは、「詳しい動き」の中を段落や表で分ける。
- 説明の文と例は変えずに移す。足すのは、`####` の見出しと、「何をするか」の 1〜2 文と、「書式」の行（`--help` の Usage と同じ）だけとする。移す前と後で、本文の行が欠けていないことを確かめる（見出しの行を除いた比べ方でよい）。
- 入口（`command-reference.md`）の「コマンドの一覧」と、ほかの文書からこのファイルの章への参照（章のタイトルで書いたもの・アンカー）を、変えた見出しに合わせて付け替える。
- 確かめは `npm run lint:md` と、文書のリンクの検査（`npm run docs:build` は親の検証で通す）。`CHANGELOG.md`・`package.json` と保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。

## 4. 作業内容

| No  | 作業                                                    | 担当 | 状態 | メモ |
| --- | ------------------------------------------------------- | ---- | ---- | ---- |
| 1   | exec の章を目的で分け、サブコマンドの小見出しをそろえる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
