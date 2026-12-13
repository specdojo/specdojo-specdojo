---
specdojo:
  id: prj-0001:pjr-qygz-coordinator-collect
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-13T12:04:13Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-FRTY
---

# PJR-QYGZ 管理する project の宣言と coordinator collect を作る

## 1. 概要

coordinator.manages・coordinated_by の設定と検査を足し、同じリポジトリと別のリポジトリの project の項目を Git の refs から同じ形で読む coordinator collect を作る

## 2. 入力

- 設計の正本: cli の feature/coordinator の specdojo:coordinator-orchestrator-guide（PJR-PFC7）の「子の todo の分け方の案」の 2 番。cli の変更は --integration-branch cli=feature/coordinator で統合する

## 3. 完了条件

- 設定に `projects.<id>.coordinator.manages`（同じリポジトリの project ID か `external_projects` の別名の並び）と `projects.<id>.coordinated_by.project` が足され、設定の schema と設定リファレンスに説明がある。`manages` の 2 つの値が同じ `(project_id, repository)` に解決される設定と、解決できない値は、`coordinator collect` の前に理由とともに拒否される。
- `coordinator collect --project <統括の project>` が、`manages` の各 project の項目を、同じリポジトリのものも別のリポジトリのものも Git の refs（統合ブランチと、`sync` を有効にした project の register のブランチ）から同じ形で読む。作業ツリーの途中の変更に左右されない。
- 出力は設計の文書の「出力の列」の列を持つ。`--format json` と表の形があり、`--status` で状態を絞れる。読めない project は `unreadable` の行と理由を出し、他の project は読み続ける。表示の ID は `<label>:PJR-XXXX`（同じリポジトリなら project ID、別のリポジトリなら別名）。
- 依存が止めているかの判定は `registerDependencyBlockReason` と同じ判定、受信箱に載っているかは `collectRegisterInboxEntries` と同じ判定を使い、判定を二重に持たない。
- 単体テストと、一時の 2 つの Git リポジトリ（片方に統括と prj-0001、もう片方に同じ ID の prj-0001）を使う結合テストで、同じ形で読むこと・同じ ID を取り違えないこと・宣言の誤りの拒否・読めない project の扱いを確かめている。
- コマンドリファレンスに `coordinator collect` の章があり、設計の文書の該当の節が実装に合わせて直されている。
- 親の検証（`npm test` を含む）が通る。`CHANGELOG.md` は変えず、対応結果に区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
