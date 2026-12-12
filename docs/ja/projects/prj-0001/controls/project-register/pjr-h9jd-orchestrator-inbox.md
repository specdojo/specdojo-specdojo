---
specdojo:
  id: prj-0001:pjr-h9jd-orchestrator-inbox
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
  registered_at: "2026-12-12T14:46:13Z"
  block_reason: "checkpoint failed: Worktree preparation failed: specdojo build exited with 1 in /workspaces/specdojo-workspace/worktrees/prj-0001-PJR-H9JD/project. Generated docs are gitignored and must be rebuilt pe…"
  derived_from:
    - PJR-9C2B
  commit_type: feat
---

# PJR-H9JD project 間の受信箱と受け手のオーケストレーターの起こし方を作る（9C2B の B）

## 1. 概要

よそから来た未処理の項目を一覧にし、routine で受け手のオーケストレーターを非対話で起こして仕分け（question・handoff の起票、優先度の案）だけをさせる。autopilot の承認と close は人に残す

## 2. 入力

- PJR-9C2B の決定（2026-12-12、indie）: B から始め C（統括）を目標に段階的に進める。この todo は B にあたる
- 受け手に許すのは仕分け（question・handoff の起票、優先度の案）だけ。実行の承認（autopilot）と close は人に残す
- 統括の権限・上限・名簿の名前は B を回した後に別の decision で決めるため、この todo では入れない
- 受信箱の判定（よそから来た・未処理）の定義、コマンドと生成物の名前は executor が設計して個票の対応結果に記録してよい

## 3. 完了条件

- 受信箱の一覧: `register build` が、よそから来た open の項目のうち受け手の側でまだ仕分けていないものの一覧を生成する。「よそから来た」「仕分け済み」の判定の定義は executor が決め、理由を個票の対応結果に記録する。
- 仕分けの起動: 受信箱の項目について受け手のオーケストレーターの agent を非対話で起動する specdojo のコマンドを足す。routine の `action.kind: specdojo` から起動でき、件数の上限と `--dry-run` を持つ。
- 許す操作の制限: 起動した agent に許す登録簿の操作は、question・handoff の起票と、優先度の案を個票に書くことだけとする。autopilot の付与、状態遷移（close など）、成果物と `src` の変更はコマンドの側で拒否し、拒否を単体テストで確かめる。
- 仕分け済みの記録: 仕分けたことを event に残し、次の回の受信箱に出さない。同じ項目を二重に仕分けないことを単体テストで確かめる。
- routine の例: 配布する routine の例を、既定で `enabled: false` にして足す。prj-0001 の routine の定義は変えない。
- 保護された設定: agent の定義・名簿・exec-defaults に足すものが要る場合は、ファイルを変えず、案を個票の対応結果に書く。pipeline では報告の `handoff` にも書く。反映は利用者の承認のもとで行う。
- 文書: 登録簿運用ガイドとコマンドリファレンスに、受信箱の一覧・起動のコマンド・許す操作の範囲・routine の例を書く。
- 検査: 型検査・lint・単体テストを流し、親の検証を通す。
- CHANGELOG: `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作って区分と行の文案を書く。利用者への影響が無ければ『なし』と書く。

## 4. 作業内容

| No  | 作業                                     | 担当                  | 状態 | メモ |
| --- | ---------------------------------------- | --------------------- | ---- | ---- |
| 1   | 受信箱の判定と一覧を設計して作る         | DEV                   | open | -    |
| 2   | 仕分けのコマンドと、許す操作の制限を作る | DEV                   | open | -    |
| 3   | routine の例と文書を書く                 | DEV                   | open | -    |
| 4   | 検査と親の検証                           | DEV                   | open | -    |
| 5   | 実物での確かめと close                   | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
