---
specdojo:
  id: prj-0001:xer-pjr-dxpv-20261217t003317z-7aa2bed5
  type: exec-result
  task_id: PJR-DXPV
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-DXPV/20261217T003317Z-7aa2bed5/plan.md
  started_at: "2026-12-17T00:33:25.605Z"
  completed_at: "2026-12-17T00:40:53.630Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- grade の `vp-qe-config-validity` の検査が、インラインコードとフェンスコードの中の `_TODO_`・`_ASSUMPTION_` を数えないように直した。コードを除く処理は `cli:src/shared/markdown-code.ts` に共通化し、`cli:src/grade/plan.ts`・`cli:src/register/update.ts`・`cli:src/register/work-table.ts` で使う。過去の採点に残るこの検査の指摘は、次の grade plan に渡さない。テスト（`cli:tests/src/shared/markdown-code.test.ts`・`cli:tests/src/grade/yaml.test.ts`・`cli:tests/src/grade/repo-results.test.ts`）と `cli:docs/ja/specdojo/references/command-reference.md`、個票の対応結果を更新した。テストと型検査は executor では実行しておらず、親の検証に委ねる。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/grade/plan.ts`: 変更
- `cli:src/register/update.ts`: 変更
- `cli:src/register/work-table.ts`: 変更
- `cli:tests/src/grade/repo-results.test.ts`: 変更
- `cli:tests/src/grade/yaml.test.ts`: 変更
- `cli:src/shared/markdown-code.ts`: 追加
- `cli:tests/src/shared/markdown-code.test.ts`: 追加

## 3. 申し送り

- CHANGELOG の「不具合修正」の文案: `specdojo grade` の機械的な検査（`vp-qe-config-validity`）が、インラインコードとコードブロックの中の `_TODO_`・`_ASSUMPTION_` まで未解決の目印と数え、記法を説明する文書に major を付ける不具合を直しました。過去の採点に残るこの検査の指摘は、再評価の plan に前回の指摘として示しません。`register close` の `_TODO_` の判定も同じ処理にそろえ、閉じていないバッククォートの後ろに残る目印を見落とさないようにしました（PJR-DXPV）。
- `sample-authoring-standard` の「未確定の事項は、対象成果物で…明示する」の行（78 行目）は、`_ASSUMPTION_` をコードで囲まずに書いている。成果物としての採点では今後も major になるため、標準の側でインラインコードにする必要がある。この項目では変えていない。
- 4 文字以上の字下げだけで書いたコードブロックは除かない。リストの続きの行と区別できず、本文の目印を見落とすおそれがあるため。
- オーケストレーターが、差分と標準の文書での検査の結果を確かめてから cli の develop へ取り込む。
- 作業用の `tmp/edit.mjs` は、削除が承認待ちになり project の worktree に残っている。commit の対象外。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` script が無い。個票の参照は wikilink だけで書いた。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-DXPV` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                 | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-DXPV` | `cli`      | `feature/grade-marker-inline-code` | `exec/prj-0001-PJR-DXPV` | merged    | not applicable | `ede69c6a691b6cc0ad61dc30df4d28bcab346d49` | 2026-12-17T00:48:34.013Z |
| `prj-0001:PJR-DXPV` | `vscode`   | `develop`                          | `exec/prj-0001-PJR-DXPV` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T00:48:34.013Z |

<!-- markdownlint-enable MD013 -->
