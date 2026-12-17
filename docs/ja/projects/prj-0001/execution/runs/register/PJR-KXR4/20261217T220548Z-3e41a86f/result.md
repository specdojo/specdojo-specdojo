---
specdojo:
  id: prj-0001:xer-pjr-kxr4-20261217t220548z-3e41a86f
  type: exec-result
  task_id: PJR-KXR4
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-KXR4/20261217T220548Z-3e41a86f/plan.md
  started_at: "2026-12-17T22:07:59.716Z"
  completed_at: "2026-12-17T22:18:14.051Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 複数リポジトリの運用の 4 章を新しい `multi-repository-guide`（`draft`）へ移し、`docs-structure-guide` は採用条件と配置の内容に絞った。移した章を指す参照、全体概要ガイドの一覧、サイドバー、`dct-framework-docs.yaml`、個票を更新した。移した本文の違いは見出しの番号と階層だけである。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-framework-docs.yaml`: 変更、+10 / -0 行
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/docs-structure-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/release-v0-3-0-migration-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/specdojo-overview-guide.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:packages/docs-site/.vitepress/sidebar-config.ts`: 変更
- `cli:docs/ja/specdojo/guides/multi-repository-guide.md`: 追加

## 3. 申し送り

- 分けた理由: 「現行実装の境界」は exec を実行するときの動作の説明なので移した。「設定・hook・CI の分担」は、何をどちらのリポジトリに置くかの説明なので `docs-structure-guide` に残した。
- CHANGELOG に書く事項: 区分は Changed（文書）。文案: 複数リポジトリの運用ガイド（`multi-repository-guide`）を新設し、ドキュメント構成ガイドの「別リポジトリ構成」から、現行実装の境界、`Refs:` と result による追跡、worktree と統合の順序、統合の失敗と再開を移しました。規則と手順は変わりません（PJR-KXR4）。
- 新しいガイドの採点と、実際の実行での確かめはオーケストレーターが行う。個票の作業内容の 5 行目は `open` のまま残した。
- 作業用の `tmp/split.py` は、削除が許可されず project worktree に残っている。未実行のファイルで、`tmp/` 配下のため commit の対象外である。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-KXR4` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                              | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-KXR4` | `cli`      | `feature/prj-0001/split-multi-repository-guide` | `exec/prj-0001-PJR-KXR4` | merged    | not applicable | `26208e28b09bd7514e2c39aae196a1214c0f4673` | 2026-12-17T22:19:02.962Z |
| `prj-0001:PJR-KXR4` | `vscode`   | `develop`                                       | `exec/prj-0001-PJR-KXR4` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T22:19:02.962Z |

<!-- markdownlint-enable MD013 -->
