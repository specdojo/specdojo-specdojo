---
specdojo:
  id: prj-0001:pjr-n2q8-prune-closed-run-records
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-30T06:29:39Z"
  due_on: null
  block_reason: "parent validation failed: cli:lint-ts, cli:test-integration, cli:typecheck"
  derived_from:
    - PJR-KFGX
  depends_on:
    - PJR-VFGP
---

# PJR-N2Q8 閉じて指定した日数がたった実行の記録を、ツリーから外すコマンドを作る

## 1. 概要

PJR-A623 の案 B1。既定では動かない小さなコマンドにとどめ、採点の書き手の根拠になる記録は残す

## 2. 入力

- 決定は PJR-KD66、残す条件は PJR-A623 の「案 B」にある。2026-12-30 に indie が、記録の軽量化を勧めの案で進めることを承認した
- PJR-A623 の見込みでは、書き手の根拠を残しても増えるのは約 660 ファイルなので、索引は作らず、記録を残す形にする
- 統合先は cli の feature/lighten-run-records。コマンド名の例は exec records prune

## 3. 完了条件

- 項目が閉じて指定した日数がたった実行の記録を、作業ツリーと Git の追跡から外すコマンドがある。日数は引数で指定でき、commit は人が行う
- `--dry-run` で、何も変えずに、対象の項目・ファイルの件数・残す項目とその理由の件数を見られる
- 次の記録は外さない: 閉じていない項目、止まっていて再開できる run、作業ツリーが残っている run、今ある文書を最後に書いた run を持つ項目、文書ごとの最新の condense の結果を持つ項目、job・trial・CBT・`exec/events/`・`grade/`
- 閉じた時刻や、残す条件を確かめられない項目は外さず、理由を示す
- commit していない変更がある記録は外さず、理由を示す
- 外した後も、採点で書き手を探す処理の結果が変わらない。記録の検査・ダッシュボード・再開・監視がエラーにならない
- 外すと変わるもの（ダッシュボードの件数など）と、外した記録を Git の履歴から読む方法が、日本語と英語のガイドとコマンドリファレンスにある
- 上を自動テストで確かめてある。全体の検査は、親の検証で確かめる
- prj-0001 の記録は外さない。適用は PJR-KFGX で、対象を示して承認を得てから行う
- CHANGELOG は変えず、個票の対応結果の「CHANGELOG に書く事項」に区分と文案を書いてある

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ |
| --- | ---------------------------------- | ---- | ---- | ---- |
| 1   | 対象を選ぶ処理とコマンドを作る     | DEV  | open | -    |
| 2   | 自動テストを足す                   | DEV  | open | -    |
| 3   | ガイドとコマンドリファレンスを直す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
