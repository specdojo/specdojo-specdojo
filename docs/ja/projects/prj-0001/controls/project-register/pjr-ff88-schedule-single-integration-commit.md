---
specdojo:
  id: prj-0001:pjr-ff88-schedule-single-integration-commit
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
  registered_at: "2026-12-28T05:16:02Z"
  due_on: "2026-12-29"
  block_reason: "integrate failed: cli: pre-integration check failed (no repository was integrated in this attempt): cli: a merge is in progress in /workspaces/specdojo-workspace/worktrees/cli-next-check; integrated r…"
---

# PJR-FF88 schedule の実行の commit を 1 件にまとめ、題名でタスクがわかるようにする

## 1. 概要

schedule のタスクは 1 回の実行で 4〜6 件の commit を作り、題名も ID だけで中身がわからない。成果と統合を 1 件にまとめ、記帳の題名を読めるようにする。

## 2. 入力

- indie の承認（2026-12-28、案 A とメッセージの改善）。2026-12-10 以降の 107 タスクのうち 78 が 4 件（claim・成果・merge・complete）、19 が 6 件（block・unblock が加わる）だった。登録簿の項目の実行では、統合を 1 件にする形を導入済みである。入れる版は 0.23.0

## 3. 完了条件

- schedule のタスクの成功した 1 回の実行で、プロジェクトリポジトリの統合先に入る成果の commit が 1 件になる。形と、merge commit に戻す例外の条件は、登録簿の項目の実行と同じにし、同じ処理を使う
- 統合の commit の本文に、登録簿の項目と同じ要点（実行の要点・途中の commit の題名・統合した先端・参照）が入る
- schedule のイベントの commit（claim・complete・block・unblock・release など）の題名から、ID を見なくても、どのタスクが、どうなったかがわかる。タスクの名前を入れ、長いときは、今ある題名の切り詰めの決まりに従う。`output_locale` の言語に合わせるかは、登録簿の記帳の題名にそろえる
- 開始の記録（claim）は、残す。完了の記録をまとめる案 B は、この項目では行わない
- 途中で落ちた run の再開、二重の着手の防止、統合済みの判定、`register history`・`register log`・`exec status` などの読み取りが、まとめた後も、前からある履歴でも、同じ結果になる
- 履歴を書き換えない。push 済みの commit を変えない。登録簿の専用ブランチを使う設定と使わない設定の両方で確かめてある
- 使い捨てのリポジトリで実際に流し、直す前と後の commit の件数と題名を表にしてある。場合分けをテストで確かめてある
- 関係するガイド・リファレンス（日本語と英語）を直し、英語版の翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ |
| --- | ------------------------------------ | ---- | ---- | ---- |
| 1   | 今の commit を作る場所と件数を調べる | DEV  | open | -    |
| 2   | 直してテストを足す                   | DEV  | open | -    |
| 3   | 前と後を比べ、対応結果にまとめる     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
