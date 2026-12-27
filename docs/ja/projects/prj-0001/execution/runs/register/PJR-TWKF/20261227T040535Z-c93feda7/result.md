---
specdojo:
  id: prj-0001:xer-pjr-twkf-20261227t040535z-c93feda7
  type: exec-result
  task_id: PJR-TWKF
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-TWKF/20261227T040535Z-c93feda7/plan.md
  started_at: "2026-12-27T04:05:46.230Z"
  completed_at: "2026-12-27T04:23:52.889Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 記帳の commit を除き、登録項目ごとに 1 行で変更を示す読み取り専用のコマンド `specdojo register log` を実装し、単体・結合テスト、日英の文書、個票の対応結果をそろえた。event 8,000 件の一時リポジトリで、既定の 30 日分が 1.6〜1.9 秒だった。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/en/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/register/ref-snapshot.ts`: 変更
- `cli:src/register/register.ts`: 変更
- `cli:src/shared/agent-role.ts`: 変更
- `cli:src/shared/command-stability.ts`: 変更
- `cli:tests/src/commands/agent-role-guard.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:src/register/log-command.ts`: 追加
- `cli:src/register/log.ts`: 追加
- `cli:tests/src/register/log.integration.test.ts`: 追加
- `cli:tests/src/register/log.test.ts`: 追加
- `cli:tests/src/register/tmp-perf.integration.test.ts`: 追加

## 3. 申し送り

- `cli:tests/src/register/tmp-perf.integration.test.ts` は速さを測る一時ファイルとして作ったが、executor の権限で削除できなかった。event 2,000 件で件数を確かめる軽いテストに書き直して残した。`log-volume.integration.test.ts` などへの改名か、削除が要る。
- 実リポジトリでの `register log` の実行は executor の環境で許可されず、していない。統合の後に `specdojo register log --project prj-0001` を 1 度流し、一覧と時間を確かめる。
- PJR-797D・PJR-CRMQ が作る新しい形の commit は、まだ実物が無い。成果物を merge や 1 件の commit にまとめた形を想定してテストした。両項目の統合の後に、実物の commit で表示を確かめる。
- 決めたこと: 既存の `register history`（event ごとの監査、stable）・`register changes`（カーソルからの差）・`exec status`（今の状態）とは目的が違うため、新しいコマンド `register log`（experimental）にした。agent の環境では読み取りとして通す。期間の既定は直近 30 日。
- 速さ（一時リポジトリ、2,000 項目・event 8,000 件・commit 計 14,002 件、CLI の起動時間は含まない）: 登録簿の ref が 1 本のとき 7 日 0.7 秒・30 日 1.6 秒・90 日 2.9 秒、3 本のとき 0.9 秒・1.9 秒・3.5 秒。
- CHANGELOG に書く事項（追加）: `specdojo register log` を足した。記帳の commit を除き、登録項目ごとに 1 行で、日付・状態・結論と、変えたリポジトリの commit を示す。登録項目の無い commit は別に一覧にする。期間・状態・件数で絞れ、`--json` でも出せる（experimental）。移行の注意: なし。
- 適用外の検証: `npm run validate:history-links`（プロジェクトのリポジトリの package.json に validate:history-links script が存在しない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-TWKF` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-TWKF` | `cli`      | `feature/commit-tidy-1227` | `exec/prj-0001-PJR-TWKF` | merged    | not applicable | `6d6b02f14549e3ccb7f964ea8a9279e23cd345d8` | 2026-12-27T04:24:30.298Z |
| `prj-0001:PJR-TWKF` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-TWKF` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T04:24:30.298Z |

<!-- markdownlint-enable MD013 -->
