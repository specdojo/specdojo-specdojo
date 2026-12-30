---
specdojo:
  id: prj-0001:xer-pjr-n2q8-20261230t082545z-00eab9c2
  type: exec-result
  task_id: PJR-N2Q8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-N2Q8/20261230T082545Z-00eab9c2/plan.md
  started_at: "2026-12-30T08:25:58.270Z"
  completed_at: "2026-12-30T09:01:44.020Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 親の検証で落ちた 2 か所を直した。`records-prune.ts` の使っていない `dirname` の import を消し、統合テストの監視の確認を `target.id` で見る形にした。個票の残課題は、prj-0001 の写しでの `--dry-run` を確かめ済みとする記述に改めた。選ぶ条件と表示の実装は変えていない。直したテストと `lint:ts`・`typecheck` は executor では流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/en/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/product/010-business-specs/040-user-interface-model/clis-exec-commands.md`: 変更
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/exec/commands.ts`: 変更
- `cli:src/exec/plans-condense-findings.ts`: 変更
- `cli:src/exec/run-log-expiry.ts`: 変更
- `cli:src/grade/editor.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:src/exec/records-prune.ts`: 追加
- `cli:tests/src/exec/records-prune.integration.test.ts`: 追加

## 3. 申し送り

- 直した統合テスト `tests/src/exec/records-prune.integration.test.ts` と `lint:ts`・`typecheck` は executor では流していない。親の検証の結果で判断する。
- prj-0001 の記録は外していない。オーケストレーターが写しで `exec records prune --older-than 7 --dry-run` を確かめ済みである。適用は PJR-KFGX で、対象を示して承認を得てから行う。
- 「今ある文書」に登録簿の個票と実行の記録は数えない。どの run も個票を書くため、数えるとほとんどの項目が残る。どちらも採点しない。この扱いはガイドと個票に書いた。
- CHANGELOG は変えていない。区分 Added と日英の文案を、個票の「CHANGELOG に書く事項」に書いた。
- 前回の作業用ファイル `tmp/hist.mjs` と `tmp/edit.mjs` が worktree に残っている。`tmp/` は commit の対象から除外される。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-N2Q8` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch            | exec branch                        | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------- | ---------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-N2Q8` | `cli`      | `feature/lighten-run-records` | `feature/prune-closed-run-records` | merged    | not applicable | `0cfbb3d6dbc4b2eeeb07a8da7f123f14b8927c94` | 2026-12-30T09:02:14.276Z |
| `prj-0001:PJR-N2Q8` | `vscode`   | `develop`                     | `feature/prune-closed-run-records` | unchanged | not applicable | not applicable (no changes)                | 2026-12-30T09:02:14.276Z |

<!-- markdownlint-enable MD013 -->
