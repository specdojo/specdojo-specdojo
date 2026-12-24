---
specdojo:
  id: prj-0001:xer-pjr-aptb-20261224t203356z-00e54459
  type: exec-result
  task_id: PJR-APTB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-APTB/20261224T203356Z-00e54459/plan.md
  started_at: "2026-12-24T20:34:06.206Z"
  completed_at: "2026-12-24T20:48:20.332Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 端末の無い実行での専用ブランチの取り込み（fetch と ls-remote）は、認証の入力を求めず、認証が要ることを示して失敗するようにした。時間の上限 `sync.fetch_timeout_seconds`（既定 600 秒）を足し、上限では子孫のプロセスごと止める。再現テスト 2 件は直す前に失敗し、直した後に成功した。schema・検証・設定リファレンス（日英）・個票も更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更
- `cli:src/orchestrator/attach-fetch.ts`: 変更
- `cli:src/shared/git.ts`: 変更
- `cli:src/shared/register-branch.ts`: 変更
- `cli:src/shared/register-merge.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:tests/docs/specdojo/schemas/specdojo-config-schema.test.ts`: 変更
- `cli:tests/src/orchestrator/attach-fetch.integration.test.ts`: 変更
- `cli:tests/src/register/fetch-sync-branch.integration.test.ts`: 変更
- `cli:tests/src/shared/register-sync-config.test.ts`: 変更
- `cli:src/shared/git-network.ts`: 追加
- `cli:tests/src/register/fetch-sync-unattended.integration.test.ts`: 追加
- `cli:tests/src/shared/git-network.integration.test.ts`: 追加

## 3. 申し送り

- 残課題: 専用ブランチへ書く側（`--commit` の記帳、`register branch-push`・`branch-refresh`、`cli:src/routine/sync.ts`）の通信には、認証の入力を止める扱いと時間の上限が当たらない。無人の実行でも同じ理由で止まりうるため、`FETCH_HEAD` の件と合わせて別の項目で直すかを決める。
- 端末の有無の判定: `/dev/tty` を開けて、自分のプロセスグループが端末の前面にあるときだけ端末ありとする。環境変数 `CI` があれば端末なし、Windows は標準入力で決める。Git と ssh は標準入力でなく `/dev/tty` から読み、バックグラウンドで読むと止まるため。
- CHANGELOG の文案（追加）: `sync.fetch_timeout_seconds`（既定 600 秒）。専用ブランチの取り込みで、リモートと通信する Git の時間の上限を設定できる。上限に達すると、子のプロセスごと止めて失敗する。
- CHANGELOG の文案（修正）: cron・CI・バックグラウンドなど端末の無い実行で、専用ブランチの取り込みが認証の入力を待って止まることがある問題。入力を求めず、認証が要ることを示して失敗する。
- macOS と Windows の実機では確かめていない。保護された設定の変更は要らない。
- 統合の後に、オーケストレーターが `docs:build` を確かめる。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-APTB` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-APTB` | `cli`      | `feature/post-0200-fixes` | `exec/prj-0001-PJR-APTB` | merged    | not applicable | `d2ff489a1c4dfd7b1ac0eb063e30eeeaf2ce2a9e` | 2026-12-24T20:49:00.365Z |
| `prj-0001:PJR-APTB` | `vscode`   | `develop`                 | `exec/prj-0001-PJR-APTB` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T20:49:00.365Z |

<!-- markdownlint-enable MD013 -->
