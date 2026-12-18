---
specdojo:
  id: prj-0001:xer-pjr-r6xc-20261218t123852z-14d9727c
  type: exec-result
  task_id: PJR-R6XC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-R6XC/20261218T123852Z-14d9727c/plan.md
  started_at: "2026-12-18T12:39:01.193Z"
  completed_at: "2026-12-18T12:51:51.390Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 親の検証 cli:test-docs が落ちた原因を直した。ドキュメント構成ガイドから実行記録の配置の木がなくなったためで、完了条件どおりの変更なのでガイドには木を戻していない。run-records.test.ts の it.each の対象から docs-structure-guide を外し、plan-result-lifecycle-guide だけを確かめる形にした。plan-result-lifecycle-guide に同じ木と出どころ（register・schedule・job）の説明があることを確かめた。直した理由は個票の対応結果に書いた。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/docs-structure-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/schedule-design-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/specdojo-overview-guide.md`: 変更
- `cli:docs/ja/specdojo/references/directory-layout-reference.md`: 変更
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/ja/specdojo/standards/id-and-file-naming-standard.md`: 変更
- `cli:tests/src/exec/run-records.test.ts`: 変更

## 3. 申し送り

- `cli:tests/src/exec/run-records.test.ts` の `it.each` から `docs-structure-guide` を外した。章を外すのは完了条件どおりの変更で、実行記録の配置の木の正本は `plan-result-lifecycle-guide` の `配置` の章にある。理由は個票の対応結果の「外した章の内容の行き先」の小節に書いた。
- 作業内容 4（文面を indie が確かめる）は人の確認のため open のまま残っている。
- この回では `validate:history-links` を実行できていない（プロジェクトリポジトリにスクリプトがなく、cli のバイナリの直接実行は承認がないため動かせなかった）。親の検証または人の手で確かめる。
- 適用外の検証: `npm run validate:history-links`（project repository package.json does not define validate:history-links (exit 1: Missing script)）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-R6XC` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                    | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-R6XC` | `cli`      | `feature/prj-0001/drop-specdojo-unit` | `exec/prj-0001-PJR-R6XC` | merged    | not applicable | `ea2a59a6ceeb30c840b5d43c9af7e7050a2f0183` | 2026-12-18T13:00:35.777Z |
| `prj-0001:PJR-R6XC` | `vscode`   | `develop`                             | `exec/prj-0001-PJR-R6XC` | unchanged | not applicable | not applicable (no changes)                | 2026-12-18T13:00:35.777Z |

<!-- markdownlint-enable MD013 -->
