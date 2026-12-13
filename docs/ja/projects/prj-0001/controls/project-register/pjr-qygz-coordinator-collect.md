---
specdojo:
  id: prj-0001:pjr-qygz-coordinator-collect
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-13T12:04:13Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-13T12:36:13Z"
  conclusion: coordinator.manages・coordinated_by の設定と検査、Git の refs から同じ形で読む coordinator collect（表・JSON・--status、unreadable の行）を作った（cli feature/coordinator）。2 つのリポジトリの結合テストで同じ ID を取り違えないことを確かめた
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

| No  | 作業                                                                                            | 担当 | 状態 | メモ                                                                            |
| --- | ----------------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------- |
| 1   | 設定に `coordinator.manages`・`coordinated_by.project` の型と読み込み時の検査を足す             | DEV  | done | `cli:src/shared/coordinator-config.ts`、`cli:src/shared/specdojo-config.ts`     |
| 2   | 登録簿を refs から読む部品を作り、`externalItemIds` と refs の選び方を共通にする                | DEV  | done | `cli:src/register/ref-snapshot.ts`、`cli:src/register/derivation.ts`            |
| 3   | 依存の止まりと受信箱の判定を、作業ツリー以外の項目にも使える形に切り出す                        | DEV  | done | `dependencyBlockReason`・`registerInboxOrigins`。既存の関数はこれを呼ぶ         |
| 4   | `coordinator collect`（宣言の解決と重複の拒否、表と JSON、`--status`、`unreadable` の行）を作る | DEV  | done | `cli:src/coordinator/collect.ts`、`cli:src/commands/coordinator.ts`             |
| 5   | 単体テストと、一時の 2 つの Git リポジトリの結合テストを足す                                    | DEV  | done | `cli:tests/src/coordinator/`、`cli:tests/src/shared/coordinator-config.test.ts` |
| 6   | 設定の schema・設定リファレンス・コマンドリファレンス・設計ガイドを直す                         | DEV  | done | 安定度の表に `coordinator`（experimental）を足した                              |
| 7   | 親の検証（`npm test` を含む）                                                                   | 親   | open | executor の sandbox では流さない。親の runner の検証の結果を正とする            |

## 5. 対応結果

cli（`feature/coordinator` へ統合）に、管理する project の宣言と `coordinator collect` を足した。

- 設定: `projects.<id>.coordinator.manages` と `projects.<id>.coordinated_by.project` を足した。設定の読み込みは、`projects` の ID でも `external_projects` の別名でもない値、自分自身を指す値、`manages` の値の重複、知らないキーを理由とともに拒否する。`coordinator collect` は読む前に各値を `(project_id, repository)` へ解決し、2 つの値が同じ鍵になる設定（例: `path: "."` の別名とその project の ID）を拒否する。
- 読み方: 同じリポジトリの project も別のリポジトリの project も、統合ブランチと、`sync`・`register_sync` を有効にした project の register のブランチ（ローカルとリモート追跡）から `git cat-file --batch` で読む。作業ツリーは読まない。同じ項目が複数の ref にあるときは event の記録が長い方を使う。
- 判定: 依存の止まりは `registerDependencyBlockReason` から切り出した `dependencyBlockReason`、受信箱は `collectRegisterInboxEntries` から切り出した `registerInboxOrigins` を使い、判定を二重に持たない。
- 出力: 設計の「出力の列」の列に `id`・`title` を足した。`--format table|json`、`--status`（既定 `open,in-progress,waiting,review`）。読めない project は `unreadable` の行と理由を出し、他を読み続ける。終了コードは 0（すべて読めた）・2（読めない project がある）・1（宣言の誤りなど）。
- テスト: 単体（宣言の検査、鍵の解決と重複の拒否、共通の判定、`--status`、表）と、一時の 2 つの Git リポジトリ（hub に統括と prj-0001、other に同じ ID の prj-0001）の結合テスト（同じ形で読む・同じ ID を取り違えない・作業ツリーの変更を読まない・宣言の誤りの拒否・読めない project）。sandbox で該当のテストファイル、型検査、eslint、prettier、markdownlint を通した。
- 文書: 設定の schema、設定リファレンス（「`coordinator` と `coordinated_by` のキー」）、コマンドリファレンス（「coordinator」の章と安定度の表）、設計ガイド（collect が実装済みであること、`--date` を外したこと、「同じ形で読む」「出力の列」）を実装に合わせた。

`CHANGELOG.md` は変えていない。区分と行の文案:

- 区分: Added
- 行: `coordinator collect` を追加しました。統括の project の `coordinator.manages` が挙げる project の項目を、同じリポジトリのものも別のリポジトリのものも Git の refs から同じ形で読み、表か JSON で出します。設定に `projects.<id>.coordinator.manages` と `projects.<id>.coordinated_by.project` を追加しました（PJR-QYGZ）。

残課題と判断:

- _ASSUMPTION_: 設計の `--date` は collect の読み方に効かないため入れず、設計ガイドから外した。計画の日付は `plan draft` で扱う。
- _ASSUMPTION_: `autopilot.approval_ref` は記録する入口（設計の子の todo の 4 番）ができるまで `null` を出す。
- _ASSUMPTION_: 鍵の `repository` の比較は、ディレクトリ名ではなく主の作業ツリーの実パスで行う（同じ名前の別のリポジトリを取り違えないため）。表示はディレクトリ名。
- 作業内容の 7 番（親の検証）は親の runner の結果で確かめる。

## 6. 関連ドキュメント

- 親の項目: [[prj-0001:pjr-frty-coordinator-orchestrator]]
- 設計の正本: [[prj-0001:pjr-pfc7-coordinator-orchestrator-design]] の成果の cli `docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`（`specdojo:coordinator-orchestrator-guide`、`feature/coordinator`）
- 影響先: [[specdojo:command-reference|コマンドリファレンス]]、[[specdojo:specdojo-config-reference|設定リファレンス]]
