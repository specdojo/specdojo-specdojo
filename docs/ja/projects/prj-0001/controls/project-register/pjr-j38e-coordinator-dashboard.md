---
specdojo:
  id: prj-0001:pjr-j38e-coordinator-dashboard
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
  registered_at: "2026-12-13T12:05:53Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-13T13:51:31Z"
  conclusion: collect の結果を使う coordinator dashboard を作った（project ごとの状態別の件数・期限超過・依存の止まり・autopilot・受信箱、同じ ID の別のリポジトリは別の行）。既存の dashboard build は広げなかった（cli feature/coordinator）
  derived_from:
    - PJR-FRTY
  depends_on:
    - PJR-QYGZ
---

# PJR-J38E 複数の project の dashboard を作る

## 1. 概要

coordinator collect の結果を使い、project をまたいで進み具合を見る表示を作る

## 2. 入力

- 設計の正本: cli の feature/coordinator の specdojo:coordinator-orchestrator-guide（PJR-PFC7）の「子の todo の分け方の案」の 8 番。cli の変更は --integration-branch cli=feature/coordinator で統合する

## 3. 完了条件

- `coordinator collect` の結果を使い、管理する project をまたいで進み具合を見る表示を作る。既存の `dashboard build` を広げるか、統括の project の generated に新しいビューを作るかを executor が決め、理由を対応結果に書く。
- 表示に、project ごとの open・in-progress・waiting・review の件数、期限を過ぎた項目、依存で止まっている項目、autopilot の付いた項目、受信箱の未仕分けの件数が出る。
- 同じ ID の別のリポジトリの project を別の行として表示する。
- 単体テストで表示の中身を確かめている。
- コマンドリファレンスと設計の文書の該当の節が直されている。
- 親の検証（`npm test` を含む）が通る。`CHANGELOG.md` は変えず、対応結果に区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                                                    | 担当      | 状態 | メモ                                                                                                                    |
| --- | ------------------------------------------------------------------------------------------------------- | --------- | ---- | ----------------------------------------------------------------------------------------------------------------------- |
| 1   | `coordinator dashboard` の実装（`cli:src/coordinator/dashboard.ts`、`cli:src/commands/coordinator.ts`） | DEV       | done | `collect` の結果を project（label）ごとに数え直す                                                                       |
| 2   | 単体テスト（`cli:tests/src/coordinator/dashboard.test.ts`）                                             | DEV       | done | 件数・期限超過・依存停止・autopilot・受信箱・同 ID 別リポジトリの別行・表の形                                           |
| 3   | コマンドリファレンスの 21.4 節と設計ガイドの表を追記                                                    | DEV       | done | `cli:docs/ja/specdojo/references/command-reference.md`、`cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md` |
| 4   | 親の検証（`npm test` を含む）                                                                           | 親 runner | open | executor は実行できないため親 runner が実行する                                                                         |

## 5. 対応結果

- 方式の判断: 既存の `dashboard build` は 1 つの project の生成物を作り、リポジトリをまたぐ読み方を持たない。広げずに、`collect` の読み方を使う新しいコマンド `coordinator dashboard` を作った（`--project`・`--today`・`--format table|json`）。表は Markdown で標準出力へ出し、ファイルは書かない。
- 表示: project（label）ごとに `open`・`in-progress`・`waiting`・`review` の件数、期限超過、依存で停止、autopilot が approved、受信箱の未仕分けの件数。同じ ID で別のリポジトリの project は label が違うため別の行になる。読めない project は理由を行に出し、終了コード 2。
- 単体テスト 3 件が通ることを確認した。lint・prettier も通った。
- `CHANGELOG.md` は変えていない。区分と行の文案: 区分 `Added`、行「`coordinator dashboard`: 管理する project をまたぐ進み具合（状態別の件数・期限超過・依存で停止・autopilot・受信箱）を表で出す」。
- 残課題: 親の検証（`npm test` を含む）は親 runner の実行を待つ。

## 6. 関連ドキュメント

- [[specdojo:coordinator-orchestrator-guide]]
- [[specdojo:command-reference]]
