---
specdojo:
  id: prj-0001:xer-pjr-ap0p-20261209t145339z-1ae2d040
  type: exec-result
  task_id: PJR-AP0P
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AP0P/20261209T145339Z-1ae2d040/plan.md
  started_at: "2026-12-09T14:53:44.904Z"
  completed_at: "2026-12-09T14:58:02.105Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- assertControlGeneratedIndexes を設定の projects にある登録簿だけ検査するよう修正し、テストと個票の対応結果を更新した。

## 2. 変更ファイル

- `cli:src/docs/doc-index.ts`: 変更
- `cli:src/docs/index-command.ts`: 変更
- `cli:tests/src/docs/doc-index.test.ts`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（0.15.1 の「不具合修正」）: `specdojo index build` が、設定の `projects` に無い project（`external_projects` など）の `controls/project-register` に `generated/pjr-index.md` を求めて止まる不具合を修正した。
- prj-0002 の作業ツリーで `specdojo build` が通ることは、取り込みの後にオーケストレーターが確かめる。
- `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）は親の検証で確かめる。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-AP0P` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                           | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-AP0P` | `cli`      | `feature/register-index-configured-projects` | `exec/prj-0001-PJR-AP0P` | merged    | not applicable | `6c525c04ea2a374e4446f594758d0931c5a429bc` | 2026-12-09T15:04:51.976Z |
| `prj-0001:PJR-AP0P` | `vscode`   | `develop`                                    | `exec/prj-0001-PJR-AP0P` | unchanged | not applicable | not applicable (no changes)                | 2026-12-09T15:04:51.976Z |

<!-- markdownlint-enable MD013 -->
