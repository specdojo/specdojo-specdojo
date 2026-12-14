---
specdojo:
  id: prj-0001:pjr-r9mt-register-changes
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-14T14:13:20Z"
  completed_at: "2026-12-14T14:49:12Z"
  conclusion: register changes と監視の部品（src/register/changes.ts・changes-cursor.ts・changes-command.ts）を feature/coordinator に作った（ae7dc4f）。ref の commit を比べて event を読み、カーソルは git-common-dir の下、統括では manages の全 project、自分の event は環境変数のカーソルで既読、終了コード 0・1・2。単体 7 件・結合 2 件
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

| No  | 作業                                                                                    | 担当 | 状態 | メモ                                                                          |
| --- | --------------------------------------------------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------- |
| 1   | 監視の部品 `src/register/changes.ts` とカーソル `src/register/changes-cursor.ts` を作る | DEV  | done | 名前は案のまま。カーソルは循環 import を避けるため別のファイルに分けた        |
| 2   | `register` の commit の後に、自分の event を既読にする処理を足す                        | DEV  | done | 環境変数 `SPECDOJO_REGISTER_CHANGES_CURSOR`                                   |
| 3   | `register changes` のコマンドを足し、コマンドリファレンスと安定度の表に載せる           | DEV  | done | `experimental` に分類                                                         |
| 4   | 単体テストと 2 つのリポジトリの結合テストを足す                                         | DEV  | done | `tests/src/register/changes.test.ts`・`changes.integration.test.ts`           |
| 5   | 親の検証（`npm run lint:ts`・`npm run typecheck`・`npm test` を含む）                   | DEV  | open | executor の sandbox では親の検証を流さない。runner の親の検証の結果を正とする |

## 5. 対応結果

cli（`feature/coordinator` で統合）に次を作った。`package.json` は変えていない。

- 監視の部品（`cli:src/register/changes.ts`）: `coordinator collect` と同じ ref の選び方（`resolveManagedProjectRefs` に切り出し、`existingRegisterRefs` を使う）で ref の commit だけを先に読み、カーソルと同じ project は event を読まない（`unchanged`）。作業ツリーは読まず、`git fetch` もしない。数えるのは `add`（新規）、`start`・`wait`・`review`・`close`・`reject`・`defer`・`reopen` と状態を変える `update`（遷移）、`registerInboxOrigins` で新たに載った項目（受信箱）。欄の書き換えだけの `update`・`triage`・`renumber` などは数えない。`--project` が `coordinator.manages` を持てば、`resolveManagedProjects` で管理する全 project を同じ鍵とラベルで読む。読めない project は `unreadable` とし、カーソルの位置を残す。`orchestrator attach` 向けに、書き込みをしない `checkRegisterChanges` を入口にした。
- カーソル（`cli:src/register/changes-cursor.ts`）: `<git-common-dir>/specdojo/register-changes/<project_id>.json`。中身は project ごとの鍵・ref ごとの commit・項目ごとの event の数・受信箱の項目と、既読にした自分の event の ID（上限 1000）。カーソルの無い初回と、位置の無い project は今の位置を覚えるだけで数えない（`initialized`）。
- 自分の変化: `register` の `--commit` が commit を終えたとき、環境変数 `SPECDOJO_REGISTER_CHANGES_CURSOR` があれば、その commit が event のファイルに足した event の ID をカーソルへ書く（`cli:src/register/register.ts`）。失敗は警告だけで commit は止めない。
- コマンド（`cli:src/register/changes-command.ts`）: `specdojo register changes --project <id> [--format table|json] [--no-ack]`。終了コードは 0（すべて読めた）・2（読めない project あり）・1（宣言・引数の誤り）。`--no-ack` はカーソルを書かない。コマンドリファレンスの register の章と安定度の表（`register changes` は `experimental`）に載せ、ガイドの「検知」の表のカーソルの行に中身と初回の扱いを足した。
- テスト: 単体（新規・遷移・受信箱・欄の書き換えだけの update と triage を数えない・ref が同じなら読まない・読めない project・カーソルの無い初回・自分の event の既読・`--no-ack`）と、結合（2 つのリポジトリの統括の読み取り・自分の commit の既読・`--no-ack`・読めない project の終了コード 2）。sandbox で対象のテストファイルと `tests/src/coordinator`・`tests/src/register` を流して通った。

残課題:

- _ASSUMPTION_: 受信箱に載った外部の起票は「新規」と「受信箱」の両方に数える（ガイドの通知の例が種類ごとの件数の和で総数を出すため）。1 件にまとめるなら 2 段目（`orchestrator attach`）で決める。
- 親の検証は runner の結果を正とする（作業内容の 5 行目）。

## 6. 関連ドキュメント

- [[specdojo:coordinator-orchestrator-guide|統括オーケストレーターのガイド]] の「register の変化の通知」（根拠・設計）
- [[specdojo:command-reference|コマンドリファレンス]] の register の章（`register changes`）
- 親: PJR-S7N9。後続: 「実装の分け方の案」の 2 段目（`orchestrator attach` の PTY のラッパー）
