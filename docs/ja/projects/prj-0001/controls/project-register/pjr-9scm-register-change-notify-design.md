---
specdojo:
  id: prj-0001:pjr-9scm-register-change-notify-design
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
  registered_at: "2026-12-14T13:39:42Z"
  block_reason: "checkpoint failed: Worktree preparation failed: specdojo build exited with 1 in /workspaces/specdojo-workspace/worktrees/prj-0001-PJR-9SCM/project. Generated docs are gitignored and must be rebuilt pe…"
  derived_from:
    - PJR-S7N9
---

# PJR-9SCM register の変化を PTY 経由でオーケストレーターの TUI へ伝える仕組みを設計する

## 1. 概要

PJR-S7N9 の決定（PTY のラッパー＋specdojo の監視）に沿い、コマンドの形・検知・通知の文面・待ち受けの見分け方・node-pty の扱い・実装の分け方を統括のガイドに設計する

## 2. 入力

- PJR-S7N9（2026-12-14、indie 承認）: PTY のラッパー＋specdojo の監視。注入は決まった短い通知だけ・待ち受けのときだけ・読み取りのきっかけに限り、区切りでの doctor の確認も残す
- PTY は node-pty を使う（2026-12-14、indie が案 A を承認。案 B は OS の script コマンドなどで依存を足さない案）
- cli の作業は長く使うブランチ feature/coordinator で進める（統括の作業と同じ）

## 3. 完了条件

- cli の `feature/coordinator` の `docs/ja/specdojo/guides/coordinator-orchestrator-guide.md` に、register の変化の通知の章が足されている（PJR-S7N9 の決定に従う）。章には次がある。
  - 構成: 検知（`specdojo` が Git の ref を読む監視）と伝え方（PTY のラッパー）を分けた図または表。統括と各 project のオーケストレーターの両方で使うこと。
  - コマンドの形: TUI を PTY で包んで起動するコマンド（例: `specdojo orchestrator attach -- <TUI のコマンド>`）と、監視のコマンドまたは内部の部品の名前・引数・終了の仕方。既存のコマンドの名前と食い違わない。
  - 検知: 何を変化とみなすか（新しい項目・状態の遷移・受信箱の項目・統括の対象の project）、どこまで読んだかのカーソルの置き場、間隔の既定値、複数の変化をまとめる時間。
  - 通知の文面: 決まった短い文面（件数と、確かめるコマンド）だけで、個票の本文を流さないこと。
  - 待ち受けの見分け方: TUI が入力を待っているときだけ注入し、利用者の入力中・承認の確認の途中には割り込まない方法。claude・codex・opencode の見分け方の違いと、最初に対応するもの（claude）。
  - PTY: `node-pty` を使う（2026-12-14、indie が案 A を承認）。端末の大きさ・シグナル・終了コードの受け渡しと、`node-pty` が入らない環境での振る舞い（通知なしで TUI をそのまま起動し、区切りでの `doctor` の確認に頼る）。
  - 安全: 通知は読み取りのきっかけに限り、PJR-M9H2 の一括承認の模型と許可する操作を変えないこと。
  - 実装の分け方: 監視の実装、PTY のラッパーの実装（claude から）、codex・opencode の対応、通しの確認の順の todo の案と、それぞれの完了条件の案。
- src・テスト・`package.json` は変えない（設計だけ）。`package.json` への `node-pty` の追加は、実装の todo で利用者の承認のもとオーケストレーターが行うと書く。
- 親の検証（`npm run lint:md` を含む）が通る。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
