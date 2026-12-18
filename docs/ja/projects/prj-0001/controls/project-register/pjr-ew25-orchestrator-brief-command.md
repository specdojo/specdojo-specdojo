---
specdojo:
  id: prj-0001:pjr-ew25-orchestrator-brief-command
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
  registered_at: "2026-12-18T12:59:53Z"
  due_on: "2026-12-24"
  block_reason: "parent validation failed: cli:test-unit"
  derived_from:
    - PJR-5XXE
  depends_on:
    - PJR-EVNR
---

# PJR-EW25 プロジェクトの段階と次の一手を返すコマンドを足す

## 1. 概要

設定・ブランチ・登録簿・handoff・受信箱・移行のお知らせを読み、プロジェクトの段階と勧める次の一手を、人とオーケストレーターが読める形（JSON を含む）で返すコマンドを足す。名前と出力は decision に従う。

## 2. 入力

- 版の計画（indie、2026-12-18）: 0.19.0 に含める。期限は 12/24。

## 3. 完了条件

- PJR-EVNR の決定（1-A・2-A・4-A）に従い、cli に `specdojo orchestrator brief [--project <id>] [--format text|json]` を足す。
- 段階は次の 4 つで、上から順に最初に当たるものを返す。
  - `0 未設定`: 設定ファイルが無い、または `projects` が空。
  - `1 ブランチが無い`: 対象 project の統合ブランチ（既定 `project/<id>/develop`）がローカルにもリモート追跡にも無い。
  - `2 登録簿が空`: 登録簿に項目が 1 件も無い。
  - `3 運用中`: 上のどれでもない。
- 段階とは別に「注意」を並べる。対象は、開いている handoff、受信箱の件数、当てはまる移行のお知らせ、古い配布の写し（`.specdojo/distributed-files.json` を使う `doctor` と同じ判定）、`review` と `waiting` の項目の件数、プロダクトのリポジトリ（`repos`）の path が無いこと、agent の実行の設定（`exec-defaults.yaml`・`agent-members.yaml`）が無いこと、手元の設定にニックネームが無いこと。各注意に、勧めるコマンドを 1 つ付ける。
- 段階と注意から、次の一手を 1 つ選んで示す（段階 0〜2 はその段階を進める一手、段階 3 は注意の先頭）。
- 手元の設定（`.specdojo/specdojo.local.config.json`、主の作業ツリーだけ）に、ローカルだけのキー `user.nickname` を足す。名簿（人と agent）の nickname・alias でなければ検証の誤りにする。設定リファレンスの「許可するキー」の表に書く。値を書くコマンド（例: `config set-user --nickname <name>`。名前は決めて記録する）を足す。
- `brief` は読むだけで、ファイル・ブランチ・カーソルを変えない（`register changes` のカーソルも進めない）。設定が読めないとき（`register_sync` が残るなど）も止まらず、段階 0 と誤りの注意を返す。
- `--format json` の形をコマンドリファレンスに書き、スキーマ（`docs/specdojo/schemas/v1/` に置く）で検査するテストを足す。段階 0〜3 と各注意の単体テスト、空のリポジトリから段階 0→1→2→3 へ進める結合テストを足す。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。保護された設定は変えない。型検査・テスト・lint は親の検証で通す。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
