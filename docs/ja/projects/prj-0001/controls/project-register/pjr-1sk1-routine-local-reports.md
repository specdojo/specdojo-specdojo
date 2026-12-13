---
specdojo:
  id: prj-0001:pjr-1sk1-routine-local-reports
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-13T00:08:43Z"
  completed_at: "2026-12-13T00:31:54Z"
  conclusion: routine 運用ガイド・コマンドリファレンス・設定リファレンスに手元の状態の報告と共有の状態の報告の分け方を書き、config init の既定の除外に見張り・night-orchestrator・trace stale の報告を足した（cli develop c9d1a25）。除外した報告が公開されないことを結合テストで確かめる
---

# PJR-1SK1 手元の状態の報告を公開から外す案内と除外の雛形をそろえる

## 1. 概要

routine 運用ガイド・コマンドリファレンス・設定リファレンスに、手元の状態の報告は除外して公開せず routine publish は共有の状態の報告に限る扱いを書き、config init の除外に見張り・night-orchestrator・trace stale の報告を足す（0.17.0 に含める）

## 2. 入力

- indie の判断（2026-12-13）: develop は PC ごとに手元で進むため、夜の統合テスト・trace stale は lease なしで各 PC で流し、手元の状態の報告は共有のブランチへ公開しない。案内は 0.17.0 に含める
- prj-0001 では .gitignore で 4 種類の報告を外し、rtn-reports-publish を止めた（f4e89b26）。過去の報告を index から外す commit は register-branch-guard で止まったため、追跡を続けている
- cli の ci.yml は develop・main への push のたびに test:integration を流す

## 3. 完了条件

- `cli:docs/ja/specdojo/guides/routine-operation-guide.md` に、routine の報告を「手元の状態の報告」（その clone の作業ツリー・実行の記録を読んで書く報告）と「共有の状態の報告」に分ける考え方を書く。手元の状態の報告は lease を取らず clone ごとに流し、`.gitignore` で外して `routine publish` で公開しない。`routine publish` で公開するのは共有の状態の報告だけとする。origin の状態の検査（統合テストなど）は CI に任せる。見張り（watch-scan）・night-orchestrator・`trace stale --report` の報告は手元の状態の報告であること、Job が書く報告はその Job の中身で決めることを書く。
- 同じガイドに、すでに追跡している報告は登録簿の守り（`register branch-guard`）の範囲のため統合ブランチで index から外せず、追跡を続ける（新しい報告だけが除外で手元に残る）ことを書く。
- `cli:docs/ja/specdojo/references/command-reference.md` の `routine publish` の節と、`cli:docs/ja/specdojo/references/specdojo-config-reference.md` の `sync`（報告のブランチ）の説明を、上の扱いに合わせる。
- `config init` が `.gitignore` へ足す既定の除外（`src/shared/specdojo-gitignore.ts`）に、見張り・night-orchestrator・trace stale の報告の置き場（`docs/**/execution/reports/watch-scan/`・`docs/**/execution/reports/night-orchestrator/`・`docs/**/execution/reports/trace-stale/`）を足す。任意の `execution_path` の配置でも同じ報告の置き場が除外されるようにする。既定の除外の一覧を確かめている単体テストを合わせる。
- 除外した報告が `routine publish` の対象にならないこと（git status に出ない報告は公開されない）を、結合テストで確かめる。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。

## 4. 作業内容

| No  | 作業                                                                                                  | 担当      | 状態 | メモ                                                |
| --- | ----------------------------------------------------------------------------------------------------- | --------- | ---- | --------------------------------------------------- |
| 1   | 運用ガイド・コマンドリファレンス・設定リファレンスに手元の状態の報告の扱いを追記                      | DEV       | done | cli の 3 文書を更新                                 |
| 2   | `config init` の既定の除外と `execution_path` 別の除外に 3 つの報告の置き場を追加し、単体テストを更新 | DEV       | done | `specdojo-gitignore.ts` と対応テスト                |
| 3   | 除外した報告が `routine publish` の対象にならない結合テストを追加                                     | DEV       | done | `routine-sync.integration.test.ts`                  |
| 4   | 親の検証（typecheck・lint-ts・test-unit・test-integration・文書の検査）の実行                         | 親 runner | open | executor はサンドボックスで実行しない。親が実行する |

## 5. 対応結果

手元の状態の報告と共有の状態の報告の区別を 3 文書に書き、`config init` の既定の除外へ `watch-scan`・`night-orchestrator`・`trace-stale` の報告の置き場を足した。

- 変更ファイル（cli）: `docs/ja/specdojo/guides/routine-operation-guide.md`、`docs/ja/specdojo/references/command-reference.md`、`docs/ja/specdojo/references/specdojo-config-reference.md`、`src/shared/specdojo-gitignore.ts`、`tests/src/shared/specdojo-gitignore.test.ts`、`tests/src/routine/routine-sync.integration.test.ts`
- `CHANGELOG.md` は変えていない。
- 親の検証は executor では実行していない。結合テストの新規ケースは親の `test-integration` で確かめる。

### 5.1. CHANGELOG に書く事項

- 区分: Added（0.17.0）
- 行の文案: `config init` の既定の `.gitignore` に、見張り・night-orchestrator・trace stale の報告の置き場を追加。手元の状態の報告は公開せず、`routine publish` は共有の状態の報告に限る扱いを運用ガイド・コマンドリファレンス・設定リファレンスに追記。

## 6. 関連ドキュメント

- `prj-0001:pjr-index`
