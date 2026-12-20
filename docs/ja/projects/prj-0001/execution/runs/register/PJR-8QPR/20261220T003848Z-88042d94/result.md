---
specdojo:
  id: prj-0001:xer-pjr-8qpr-20261220t003848z-88042d94
  type: exec-result
  task_id: PJR-8QPR
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-8QPR/20261220T003848Z-88042d94/plan.md
  started_at: "2026-12-20T00:40:03.792Z"
  completed_at: "2026-12-20T00:44:26.893Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- guide 3 件と standard 4 件をメニューに載せ、「技で回す」を 5 群に分け直した。deprecated の guide 2 件も付録に載せた。個票の対応結果を更新した。

## 2. 変更ファイル

- `cli:packages/docs-site/.vitepress/sidebar-config.ts`: 変更

## 3. 申し送り

- `npm run typecheck`、`npm run lint:ts`、`npm run docs:build`（cli）は親の検証で確認する。個票の作業内容 3 行目は、そのため `open` のまま残した。
- CHANGELOG は変更していない。区分と文案は個票の対応結果の「CHANGELOG に書く事項」に書いた。
- 人の確認が必要: `npm run docs:build (in cli)`（許可された親の検証に無い。docs-site のビルドで壊れたリンクが無いか確認する。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-8QPR` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-8QPR` | `cli`      | `feature/prj-0001/docs-site-menu-missing` | `exec/prj-0001-PJR-8QPR` | merged    | not applicable | `f08c1111ed1e3397baaef9d552edad44762bd247` | 2026-12-20T00:45:22.361Z |
| `prj-0001:PJR-8QPR` | `vscode`   | `develop`                                 | `exec/prj-0001-PJR-8QPR` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T00:45:22.361Z |

<!-- markdownlint-enable MD013 -->
