---
specdojo:
  id: prj-0001:pjr-2ge9-lighten-records-in-0231
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-30T09:21:52Z"
  due_on: null
  completed_at: "2026-12-30T09:36:13Z"
  conclusion: 軽量化の版の記載を 0.23.1 にそろえ、古いログを消すことと消さない設定をお知らせに書いた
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

| No  | 作業                                     | 担当 | 状態 | メモ                                                                                       |
| --- | ---------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------ |
| 1   | お知らせ・ガイド・テストの版の記載を直す | DEV  | done | 記載を直し、旧ファイル `run-logs-untracked-0-24.yaml` はオーケストレーターが削除を済ませた |

## 5. 対応結果

完了（cli の作業ツリーに変更あり）。

- お知らせを `cli:templates/notices/run-logs-untracked-0-23-1.yaml` として書き出し、版の下限と本文を 0.23.1 にした。本文には、閉じて 7 日たった項目の手元のログと計測を `exec run` の開始時に消すことと、残すときの `run.log_retention_days` の設定を足した。
- テストの参照、日本語と英語のガイドとコマンドリファレンスを 0.23.1 に直し、英語版の `source_hash` を更新した。
- CHANGELOG に書く事項: なし。パッケージの版と変更履歴は変えていない。
- 旧ファイル `cli:templates/notices/run-logs-untracked-0-24.yaml` は、executor の権限では削除できなかったため、オーケストレーターが作業ツリーから消した。同じお知らせの重複はない。
- 型検査・lint・自動テストの全体と schema の検査は、親の検証で確かめる。

## 6. 関連ドキュメント

- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]
