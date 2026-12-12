---
specdojo:
  id: prj-0001:pjr-ektn-job-run-records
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
  registered_at: "2026-12-12T06:22:40Z"
  block_reason: "parent validation failed: cli:test-unit"
  commit_type: feat
---

# PJR-EKTN routine・job・見張りの記録の commit と push を最小にする（取り合いの回避は残す）

## 1. 概要

routine ごとに lease の有無を選べるようにし、remote へ送るのを lease の印だけにする。lease は統合ブランチへ取り込まない置き場に移し、見張りと job の記録は git に入れない。報告は 1 日 1 回まとめて取り込む

## 2. 入力

- 2026-12-12 時点で runs/job/ は 1,152 ファイルが git 管理下にあり、job-nightly-integration-tests の 20261211T190000Z の回が未追跡のまま残っていた（c09522b4 で commit した）
- XZZM の範囲の外として切り出した（2026-12-12、リリースの後に回した作業）
- 12/11 から 12/12 の昼までに routine のブランチへ 175 件の commit が入った。毎時の rtn-exec-watch-scan と rtn-dashboard-refresh の取り合い（take）と記録（record）が各 17 件で、routine の 1 回ごとに 2 回 commit・push している
- routine の次の実行の時刻は手元の状態（.specdojo の local state）にあり git に依らない。Job の idempotency と checkpoint は runs/job/ の job-run.json と手元の noop の記録から読む。見張りの手当て（watch.remedies）は prj-0001 では設定していない
- 利用者の決定（2026-12-12）: routine・job・watch の commit と push は極力少なくする。取り合いの回避（lease）は必要。案: 1 記録を lease から切り離す、2 lease を develop へ取り込まない、3 routine ごとに lease の有無を選ぶ（dashboard の作り直しと見張りは lease なし）、4 報告は 1 日 1 回まとめて取り込む

## 3. 完了条件

- routine ごとに、回の取り合い（lease）を使うかを選べる。指定が無ければ今までどおり lease を取る。lease を取らない routine は、取り合いの印と完了の印を commit も push もしない。キーの名前と置き場（routine の定義か設定か）は executor が決め、理由を個票の対応結果に書く。
- routine の同期で remote へ送るのは、lease を取る routine の取り合いの印と完了の印だけにする。見張りの記録（`watch/` の events と diagnoses）と Job の run の記録（`runs/job/`）は、git に commit しない。ただし作業ツリーか手元の状態の置き場には書き、それを読む処理は今までどおり動く。動き続けることを確かめる処理は、見張りの前の記録の読み返し、`exec watch`、Job の二重実行の防止（idempotency）と checkpoint、review 付きの Job、の 4 つ。git に入れない記録をどこに置くか（`.gitignore` で外すか、手元の状態の置き場へ移すか）は executor が決める。理由を個票の対応結果に書く。
- lease の印は、統合ブランチへ取り込まない置き場（merge しない専用のブランチ、または git の ref）に置く。`register branch-merge` の後も、統合ブランチの履歴と、統合ブランチの push の範囲に lease の commit が入らない。置き場は executor が決め、理由を個票の対応結果に書く。同じ回を 2 つの clone が同時に取ろうとしたとき、片方だけが取れることは今までどおり保つ。完了の印がある回は、lease の期限が切れた後も、別の clone が流さないことも保つ。
- routine の報告（`reports/`）は、回ごとではなく 1 日 1 回まとめて commit・push し、`register branch-merge` で統合ブランチへ取り込めるようにする。報告の commit は 1 日 1 件。まとめる契機（夜間の routine の最後の段、専用の routine、コマンドなど）は executor が決め、理由を個票の対応結果に書く。
- 手元の bare リポジトリを remote にした結合テストで、次の 4 つを確かめる。1 つ目は、lease を取る routine と取らない routine を流したときに remote へ送られる commit が lease の印だけであること。2 つ目は、2 つの clone が同じ回を取り合うと片方だけが流すこと。3 つ目は、`register branch-merge` の後の統合ブランチに lease の commit が無いこと。4 つ目は、報告が 1 日 1 件の commit で取り込まれること。
- すでに統合ブランチに commit された `routines/leases`・`watch/`・`runs/job/` の記録があるリポジトリで、`register branch-merge` と `register branch-guard --range` が止まらない。履歴は書き換えない。
- `config init` などが作る `.gitignore` の雛形や手順に、git に入れない記録の扱いが要る場合は、それも合わせる。
- `cli:docs/ja/specdojo/references/command-reference.md` の `routine` と `register branch-merge`、`cli:docs/ja/specdojo/references/specdojo-config-reference.md` の `sync`（routine のブランチの範囲の説明）を、新しい扱いに合わせて書き直す。
- `CHANGELOG.md` は変えない。CHANGELOG はプロジェクトの運用メモの決まりに従い、個票の対応結果に「CHANGELOG に書く事項」の小節を作って、区分と行の文案を書く。
- prj-0001 の設定（dashboard の作り直しと見張りの routine を lease なしにする定義、specdojo-specdojo の `.gitignore`）は executor が変えない。変えるべき内容の案を個票の対応結果に書き、反映はオーケストレーターが利用者の承認のもとで行う。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
