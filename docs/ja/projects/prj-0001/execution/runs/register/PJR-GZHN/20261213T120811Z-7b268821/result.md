---
specdojo:
  id: prj-0001:xer-pjr-gzhn-20261213t120811z-7b268821
  type: exec-result
  task_id: PJR-GZHN
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GZHN/20261213T120811Z-7b268821/plan.md
  started_at: "2026-12-13T12:08:21.016Z"
  completed_at: "2026-12-13T12:15:11.874Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- coordinator-orchestrator を予約名に追加し、予約名ごとの許す操作の表と登録簿 add/update の判定、exec の --by での拒否、単体テスト、3 文書の説明、個票の対応結果を実装・更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/register/command-types.ts`: 変更
- `cli:src/register/core.ts`: 変更
- `cli:src/register/create-commands.ts`: 変更
- `cli:src/register/update-command.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:src/shared/specdojo-members.ts`: 変更
- `cli:tests/src/shared/specdojo-config.test.ts`: 変更

## 3. 申し送り

- CHANGELOG.md の案（変更しない）: 区分 Added。文案: register の --by に予約名 coordinator-orchestrator を追加し、予約名ごとに許す操作を絞る仕組みを導入（exec の --by では受け付けない）。
- オーケストレーター本文の --by の予約名の記述に足す文の案（本文と各環境のラッパーは保護された設定のため人が反映する）: 「--by の予約名には、統括オーケストレーター用の coordinator-orchestrator がある。許す操作は、他の project への add（todo・question・note）、autopilot だけの update、統括の project の中の epic・decision・todo の add と update に限る。exec の --by では使えない。」
- 統括の project の判定は設定の project の coordinator の宣言の有無だけを見ている。宣言の形は設計の別の子で足す。
- 登録簿の transition など他のコマンドは操作名を渡しておらず、coordinator-orchestrator には既定で拒否される。エラーの文の操作名は (unspecified) になる。必要なら各コマンドの名前を渡す。
- coordinator-orchestrator-guide の現状の表には、予約名が操作を問わず通る旨の古い記述が残る。設計の正本のため触れていない。
- 親の検証（npm test、typecheck、lint を含む）は親 runner が実行する。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-GZHN` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch    | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-GZHN` | `cli`      | `feature/coordinator` | `exec/prj-0001-PJR-GZHN` | merged    | not applicable | `5fc9afb9692a7e238574208829e7f5c1df2be346` | 2026-12-13T12:22:30.000Z |
| `prj-0001:PJR-GZHN` | `vscode`   | `develop`             | `exec/prj-0001-PJR-GZHN` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T12:22:30.000Z |

<!-- markdownlint-enable MD013 -->
