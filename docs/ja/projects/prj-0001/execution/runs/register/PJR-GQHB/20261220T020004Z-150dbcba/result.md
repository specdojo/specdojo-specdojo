---
specdojo:
  id: prj-0001:xer-pjr-gqhb-20261220t020004z-150dbcba
  type: exec-result
  task_id: PJR-GQHB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GQHB/20261220T020004Z-150dbcba/plan.md
  started_at: "2026-12-20T02:00:18.582Z"
  completed_at: "2026-12-20T02:22:39.522Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- command-reference.md を入口（id は specdojo:command-reference のまま）と群ごとの 6 ファイル（setup・deliverables・register・exec・grade・orchestrator）に分け、見出しの番号を振り直した。分割前後で見出しを除く本文 2,839 行が一致した。差は、別ファイルへ移った章を指す本文 4 か所への wikilink の追加と、それに伴う表 1 つの列幅の整え直しだけ。ほかの文書の参照を 47 ファイル・122 か所付け替え、specs-sample のテスト、sidebar-config とそのテスト、markdownlint-scaffold の案内文のパスを直した。個票の作業内容と対応結果（CHANGELOG の文案を含む）を書いた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/`: 2 件（変更 2 件）
- `cli:docs/en/specdojo/rulebooks/`: 1 件（変更 1 件）
- `cli:docs/ja/product/010-business-specs/030-business-model/`: 5 件（変更 5 件）
- `cli:docs/ja/product/010-business-specs/040-user-interface-model/`: 1 件（変更 1 件）
- `cli:docs/ja/product/010-business-specs/050-system-functions/`: 1 件（変更 1 件）
- `cli:docs/ja/product/040-system-design/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/guides/`: 24 件（変更 24 件）
- `cli:docs/ja/specdojo/references/`: 10 件（変更 4 件、追加 6 件）
- `cli:docs/ja/specdojo/rulebooks/`: 5 件（変更 5 件）
- `cli:docs/ja/specdojo/standards/`: 3 件（変更 3 件）
- `cli:packages/docs-site/.vitepress/`: 1 件（変更 1 件）
- `cli:src/shared/`: 1 件（変更 1 件）
- `cli:tests/packages/docs-site/`: 1 件（変更 1 件）
- `cli:tests/src/trace/`: 1 件（変更 1 件）
- `docs/ja/projects/prj-0001/030-project-management/`: 1 件（変更 1 件、+2 / -2 行）

## 3. 申し送り

- 群の 6 ファイル（`specdojo:command-reference-setup` / `-deliverables` / `-register` / `-exec` / `-grade` / `-orchestrator`）は成果物カタログ `dct-framework-docs.yaml` に未登録。grade の対象にするなら、`command-reference` の行にならって 6 行を足す。
- 保護された設定（cli の `templates/*/orchestrator.md`、`templates/*/agents/`、`templates/agent-skills/specdojo-onboarding/SKILL.md` と、`.claude/agents/`・`.agents/`・`.codex/`・`.opencode/` の写し）は `docs/ja/specdojo/references/command-reference.md` を指したまま。入口は同じパスに残るため切れないので、直していない。直す案: 「詳細は `docs/ja/specdojo/references/command-reference.md`（コマンドの一覧から群ごとのファイルへ進む）」と書き足す。
- `npm run docs:build` と `npm test` の確かめは、親の検証とオーケストレーターで行う。
- CHANGELOG の文案（区分: 変更）: CLI コマンドリファレンスを、入口（`command-reference`）とコマンドの群ごとの 6 ファイル（導入と設定・成果物と計画・register・exec・grade・オーケストレーター）に分けました。入口の「コマンドの一覧」から、各コマンドの説明のあるファイルへ進めます（PJR-GQHB）。
- 作業用の `tmp/gqhb/` は削除が許可されず残っている（commit の対象外）。
- 適用外の検証: `npm run validate:history-links`（project repository の package.json に validate:history-links script が定義されていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-GQHB` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-GQHB` | `cli`      | `feature/prj-0001/command-reference-split` | `exec/prj-0001-PJR-GQHB` | merged    | not applicable | `0830c47c507eaa651701212c3899277304f5c100` | 2026-12-20T02:31:04.570Z |
| `prj-0001:PJR-GQHB` | `vscode`   | `develop`                                  | `exec/prj-0001-PJR-GQHB` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T02:31:04.570Z |

<!-- markdownlint-enable MD013 -->
