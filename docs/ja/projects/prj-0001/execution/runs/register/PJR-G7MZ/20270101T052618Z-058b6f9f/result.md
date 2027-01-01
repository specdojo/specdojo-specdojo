---
specdojo:
  id: prj-0001:xer-pjr-g7mz-20270101t052618z-058b6f9f
  type: exec-result
  task_id: PJR-G7MZ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-G7MZ/20270101T052618Z-058b6f9f/plan.md
  started_at: "2027-01-01T05:26:26.230Z"
  completed_at: "2027-01-01T05:40:05.625Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 設定の最上位に任意の `repository_name` を追加し、別のリポジトリへの起票でフォルダの名前の代わりに記録するようにした。起票時の名前の表示、受信箱の別名の解決、schema、日英のリファレンス、テストも更新した。追加したテストは executor では実行しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/specdojo/schemas/v1/register-events.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更
- `cli:src/build/freshness.ts`: 変更
- `cli:src/register/create-commands.ts`: 変更
- `cli:src/register/events.ts`: 変更
- `cli:src/register/external-project.ts`: 変更
- `cli:src/register/inbox.ts`: 変更
- `cli:src/register/messages/en.ts`: 変更
- `cli:src/register/messages/ja.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:tests/docs/specdojo/schemas/specdojo-config-schema.test.ts`: 変更
- `cli:tests/src/register/external-project.test.ts`: 変更
- `cli:tests/src/register/inbox.test.ts`: 変更
- `cli:tests/src/register/same-project-id-across-repos.integration.test.ts`: 変更
- `cli:tests/src/shared/specdojo-config.test.ts`: 変更
- `cli:src/shared/repository-name.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項: (1) 設定の最上位に `repository_name` を書けるようになった。別のリポジトリの project へ起票するとき、フォルダの名前の代わりにこの名前が起票元として残る。公開しないリポジトリから公開の登録簿へ起票する場合は書いておくことを勧める。書かなければ今までどおりフォルダの名前を記録する。(2) 別のリポジトリへ起票するとき、記録する起票元の名前を標準エラー出力に 1 行示す。(3) 受け手の受信箱は、相手の `repository_name` でも起票元を別名で表示する。受け手の SpecDojo も更新が要る。
- 公開しないリポジトリの側で `repository_name` を設定するまでは、フォルダの名前が記録され続ける。利用者が各リポジトリの共有の設定に書く。
- linked worktree から起票するときは、その worktree の設定を読む。`repository_name` を足す前のブランチの worktree では、フォルダの名前が記録される。
- CLI の受信箱の既存のテスト（`tests/src/register/inbox.test.ts`）に、実在するリポジトリの名前に見える値があったため、架空の名前に替えた。実在するか、公開しないものかは確かめていない。過去の commit には残るため、履歴の扱いは利用者が判断する。
- 統括の実行計画（`coordinator plan draft`）の表にも、管理する project のリポジトリのフォルダの名前が載る。完了条件の外で、承認済みの計画との照合にも使うため変えていない。統括の登録簿が公開で、公開しないリポジトリを管理する場合は、別の項目での対応を検討する。
- 作業用の `tmp/g7mz/edit.py` は、実行も削除も許可されず project の worktree に残っている。`tmp/` 配下のため commit には入らない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-G7MZ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ---------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-G7MZ` | `cli`      | `hotfix/0.23.5`    | `feature/private-origin-repository-name` | merged    | not applicable | `bd5e3b240ed9a2e33a1132ab4b5fcc95d5ba67a3` | 2027-01-01T05:40:34.444Z |
| `prj-0001:PJR-G7MZ` | `vscode`   | `develop`          | `feature/private-origin-repository-name` | unchanged | not applicable | not applicable (no changes)                | 2027-01-01T05:40:34.444Z |

<!-- markdownlint-enable MD013 -->
