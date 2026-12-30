---
specdojo:
  id: prj-0001:pjr-wtpw-keep-run-logs-out-of-git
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
  registered_at: "2026-12-30T01:09:46Z"
  block_reason: "parent validation failed: cli:test-integration"
  derived_from:
    - PJR-KFGX
  depends_on:
    - PJR-A13V
---

# PJR-WTPW 実行のログと計測を Git に入れず、作業ツリーを消す前に統合先の手元へ写す

## 1. 概要

PJR-A623 の案 A1。置き場は今のままとし、どの利用者にも効く既定の動きにする

## 2. 入力

- 決定は PJR-KD66、直すところと移し方は PJR-A623 の「案 A」と「互換への影響と移し方」にある
- 2026-12-30 に indie が、記録の軽量化を勧めの案（A1）で進めることを承認した
- 統合先は cli の feature/lighten-run-records。PJR-A13V と hotfix/0.23.1 の直しが入っている

## 3. 完了条件

- 新しい実行の `*.log` と `parent-validation-metrics.jsonl` が、register・schedule・trial のどれでも commit に入らない。`.gitignore` を更新していない利用者でも同じである
- 作業ツリーを消すすべての経路（統合の後、手での削除、やり直し）で、消す前にログと計測が統合先の手元へ写る。写せないときは警告にとどめ、統合は失敗にしない
- `log_refs` の指すファイルが無くても、再開・監視・ダッシュボード・記録の検査がエラーにならない。手元にログだけが残った run を、記録の検査が欠けと数えない
- `config init` が足す `.gitignore` の行と、すでに記録を Git に入れている利用者の移し方が、日本語と英語のガイドと移行のお知らせにある
- 上を自動テストで確かめてある。全体の検査は、親の検証で確かめる
- CHANGELOG は変えず、載せる文案を申し送りに書いてある

## 4. 作業内容

| No  | 作業                                          | 担当 | 状態 | メモ                       |
| --- | --------------------------------------------- | ---- | ---- | -------------------------- |
| 1   | 案 A1 を確かめる                              | PO   | done | 2026-12-30 に indie が承認 |
| 2   | commit の対象から外し、統合先へ写す処理を足す | DEV  | open | -                          |
| 3   | 検査・テスト・文書・移行のお知らせを直す      | DEV  | open | -                          |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
