---
specdojo:
  id: prj-0001:pjr-r9mt-register-changes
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
  registered_at: "2026-12-14T14:13:20Z"
  block_reason: "executor reported incomplete: `register changes` コマンドと監視の部品（`src/register/changes.ts`）・カーソル（`src/register/changes-cursor.ts`）・`register --commit` の後に自分の event を既読にする処理を cli に作り、コマンドリファレンス・安定度の表・ガイドを更新…"
  derived_from:
    - PJR-S7N9
---

# PJR-R9MT register の変化を数える監視の部品と register changes を作る

## 1. 概要

Git の ref から register の変化（新規・遷移・受信箱）をカーソルつきで数える部品と、読み取りのコマンド register changes を作る（統括では管理する全 project）

## 2. 入力

- PJR-9SCM で設計した統括のガイドの「register の変化の通知」の章の「実装の分け方の案」の 1 段目。cli は feature/coordinator で統合する
- 利用者は 2026-12-14 夜、PTY の件を朝まで自律で進めるよう指示した（indie）。node-pty は案 A で承認済み

## 3. 完了条件

- cli の `feature/coordinator` の `docs/ja/specdojo/guides/coordinator-orchestrator-guide.md` の「register の変化の通知」の章（PJR-9SCM） の「検知」の表のとおりに、`src/register/changes.ts`（案の名前。変えるなら理由を対応結果に書く）が ref から変化（新しい項目・状態の遷移・受信箱の項目）を数える。作業ツリーは読まず、`git fetch` をしない。ref の commit がカーソルと同じなら event を読まない。
- カーソルを `<git-common-dir>/specdojo/register-changes/<project_id>.json` に置き、worktree をまたいで 1 つにする。保護された `.specdojo/` を書かない。
- 統括の project（`coordinator.manages` を持つ）では、管理する全 project を `coordinator collect` と同じ鍵とラベルで読む。
- 自分の変化を既読にする仕組み（環境変数で渡したカーソルの置き場へ、ラッパーの中の `register` のコマンドが自分の commit した event を書く）がある。
- `specdojo register changes --project <id> [--format table|json] [--no-ack]` があり、終了コードは章の表のとおり（0・1・2）。コマンドリファレンスに載っている。
- 単体テスト: 新規・遷移・受信箱・欄の書き換えだけの update を数えないこと・読めない project・カーソルの無い初回・`--no-ack`。結合テスト: 2 つのリポジトリの統括の読み取り。
- 親の検証（`npm run lint:ts`・`npm run typecheck`・`npm test` を含む）が通る。`package.json` は変えない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
