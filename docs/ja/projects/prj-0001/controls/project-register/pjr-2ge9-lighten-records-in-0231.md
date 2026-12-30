---
specdojo:
  id: prj-0001:pjr-2ge9-lighten-records-in-0231
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-30T09:21:52Z"
  due_on: null
  block_reason: "executor reported incomplete: 版の記載を 0.23.1 に直し、古いログを消すことをお知らせの本文に書きました。ただし旧ファイル cli:templates/notices/run-logs-untracked-0-24.yaml を削除できていないため、未完了です。rm・mv・cd を挟んだ git rm はいずれも承認が必要で、回避はしていません。このままでは同じ…"
  derived_from:
    - PJR-KFGX
---

# PJR-2GE9 記録の軽量化の版の記載を 0.23.1 に直し、古いログを消すことをお知らせに書く

## 1. 概要

軽量化を 0.23.1 に含めることになったため、0.24.0 と仮に書いたお知らせとガイドを直す

## 2. 入力

- 2026-12-30 に indie が、記録の軽量化（PJR-A13V・PJR-WTPW・PJR-VFGP・PJR-N2Q8）を 0.23.1 に含めて早く出すことを勧めた。PJR-YKQN の決定でも 0.24.0 の予定は置かない
- 統合先は cli の feature/lighten-run-records

## 3. 完了条件

- 移行のお知らせ `run-logs-untracked-0-24` の版の下限が 0.23.1 になり、ID・ファイル名・テストの参照も `run-logs-untracked-0-23-1` にそろっている。お知らせの本文の版も 0.23.1 である
- 日本語と英語のガイドとコマンドリファレンスで、実行のログと計測を commit に入れなくなった版の記載が 0.23.1 になっている。英語版の `source_hash` も合っている
- お知らせの本文に、閉じて 7 日たった項目の手元のログと計測を `exec run` の開始時に消すこと、残したいときは `run.log_retention_days` を `false` か長い日数にすることが 1〜2 文で書いてある
- この変更と関係のない `0.24.0` の記載（公開の道具のテストの例、依存の版など）は変えていない
- パッケージの版と変更履歴は変えていない。お知らせの本文の変更を CHANGELOG に書く事項は『なし』とし、個票の対応結果に書いてある
- お知らせの schema の検査が通る。型検査・lint・自動テストの全体は、親の検証で確かめる

## 4. 作業内容

| No  | 作業                                     | 担当 | 状態 | メモ |
| --- | ---------------------------------------- | ---- | ---- | ---- |
| 1   | お知らせ・ガイド・テストの版の記載を直す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
