---
specdojo:
  id: prj-0001:xer-pjr-sqc0-20270102t095601z-5684b59c
  type: exec-result
  task_id: PJR-SQC0
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SQC0/20270102T095601Z-5684b59c/plan.md
  started_at: "2027-01-02T09:56:11.572Z"
  completed_at: "2027-01-02T10:42:30.790Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 再開の指示の 3 点を直した。表示している project に文書が無い wikilink を未解決にして外の URL を引かないようにし、英語のガイドの日本語のメニュー名を言い換え、`SPECDOJO_DOCS_SCOPE=projects` のときに管理する project を表示しない理由を dev の端末と日英の説明に示した。テスト 2 件を足した。テスト・型検査・lint は親の検証で確かめる。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:docs/en/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-docs-site.md`: 変更
- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:packages/docs-site/.vitepress/config.mts`: 変更
- `cli:packages/docs-site/.vitepress/coordinator-docs.ts`: 追加
- `cli:packages/docs-site/.vitepress/coordinator-links.ts`: 追加
- `cli:packages/docs-site/.vitepress/default-index-pages.ts`: 変更
- `cli:packages/docs-site/.vitepress/docs-mount.ts`: 追加
- `cli:packages/docs-site/.vitepress/git-worktrees.ts`: 追加
- `cli:packages/docs-site/.vitepress/grade-records.ts`: 変更
- `cli:packages/docs-site/.vitepress/kata-staging.ts`: 変更
- `cli:packages/docs-site/.vitepress/product-repos.ts`: 変更
- `cli:packages/docs-site/.vitepress/project-nav.ts`: 変更
- `cli:packages/docs-site/README.md`: 変更
- `cli:packages/docs-site/bin/specdojo-docs-site.js`: 変更
- `cli:src/coordinator/messages/en.ts`: 変更
- `cli:src/coordinator/messages/ja.ts`: 変更
- `cli:src/coordinator/scaffold.ts`: 変更
- `cli:tests/helpers/coordinator-docs-fixture.ts`: 追加
- `cli:tests/packages/docs-site/coordinator-docs.test.ts`: 追加
- `cli:tests/packages/docs-site/coordinator-site.integration.test.ts`: 追加
- `cli:tests/src/coordinator/scaffold.test.ts`: 変更

## 3. 申し送り

- `tmp/fix.mjs`（使わなかった作業用のファイル。中身はコメント 1 行）は、削除のコマンドが許可されなかったため残っている。`.gitignore` の対象で commit には入らない。
- 複数の project が使うプロダクトの文書から書いた `[[&lt;project&gt;:&lt;id&gt;]]` は、表示している project のどれか 1 つにだけ文書があればそのページへつなぎ、どれにも無ければ未解決とする。
- サイドバーと `[[id]]` の索引を起動中に最新にする件は、後続の PJR-3124 で行う。
- 起動の時間とメモリの目安は個票の対応結果に書いてある。今回の直しの後には測り直していない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-SQC0` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch             | exec branch                          | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------ | ------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-SQC0` | `cli`      | `feature/coordinator-docs-dev` | `feature/coordinator-docs-dev-pages` | merged    | not applicable | `6a3b017ca8ffe6a5e7821c8d6b4245bdab9da147` | 2027-01-02T10:43:00.777Z |
| `prj-0001:PJR-SQC0` | `vscode`   | `develop`                      | `feature/coordinator-docs-dev`       | unchanged | not applicable | not applicable (no changes)                | 2027-01-02T10:43:00.777Z |

<!-- markdownlint-enable MD013 -->
