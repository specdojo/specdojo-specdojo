---
specdojo:
  id: prj-0001:xer-pjr-ancb-20261216t135152z-2f96f4e5
  type: exec-result
  task_id: PJR-ANCB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ANCB/20261216T135152Z-2f96f4e5/plan.md
  started_at: "2026-12-16T13:52:01.918Z"
  completed_at: "2026-12-16T14:09:44.096Z"
  agent: agy-opus-executor
---

# Edit Result

## 1. 実施内容

- CBT 向けの派生レポートの段 3（照合と診断）を cli の `src/test-docs/cbt/match.ts` と `match-context.ts` に実装し、種別ごとの例・E1〜E6・sample の全行の照合をテストにした。前の executor が残したと見られる実装とテストを引き継いで見直し、YAML の文書の ID の読み落とし、`node_modules` の混入、テストの期待値 3 か所を直した。テスト・型検査・lint は executor では流しておらず、合否は親の検証で決まる。変更ファイル: cli:src/test-docs/cbt/match.ts、cli:src/test-docs/cbt/match-context.ts、cli:src/test-docs/cbt/types.ts、cli:src/docs/doc-index.ts、cli:tests/src/test-docs/cbt/match.test.ts、cli:tests/src/test-docs/cbt/samples.test.ts、個票 PJR-ANCB。

## 2. 変更ファイル

- `cli:src/docs/doc-index.ts`: 変更
- `cli:src/test-docs/cbt/types.ts`: 変更
- `cli:tests/src/test-docs/cbt/samples.test.ts`: 変更
- `cli:src/test-docs/cbt/match-context.ts`: 追加
- `cli:src/test-docs/cbt/match.ts`: 追加
- `cli:tests/src/test-docs/cbt/match.test.ts`: 追加

## 3. 申し送り

- 要判断（段 5 の前）: 正本が未確定で、その文書のファイルもない契約の行は、`undecided-source` と `unknown-source` の両方になり、後者で失敗する。設計の表のとおりだが、`cbt-contracts-sample` の「商品マスタの取得の要求・応答」が当たる。未確定の行を `unknown-source` から除くかを決める。
- 作業 3（差分の確認、実物の入力での確認、develop への取り込み）はオーケストレーターの担当のため `open` のまま残した。
- 設計に足したこと: 行の状態 `no_suite`、合格に数えるかを示す `counted`、人が行うテストの記録の診断、`internal_tests` の扱い、母集団の表の誤りを検査不能とすること。理由は個票の対応結果の表に書いた。
- 段 4: `counted` が真でも正本が未確定の行を含む。`all_passed` に数えるかを決める。
- 段 4: 道筋の行は、頻度のない導通テストの `suites` にだけ結ぶ。道筋の表に頻度の列がないため。
- 段 5: `matchCbt` と `loadMatchContext` はまだどのコマンドからも呼んでいない。出力を作るときにつなぐ。
- 段 5: 入れ子の置き場の `ambiguous-contract` では、テストをどちらの行にも結ばない。内側の行にほかのテストがなければ `contract-untested` も出る。
- この run では、開始時点の worktree に前の executor の未完了の成果があった。cli 側の git の参照は承認が要り使えなかったため、ファイルの更新日時から判断した。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script がない）
- rate limit後に agy-opus-executor から opus-executor へ切り替え、2026-12-16T14:02:55.780Z に再開

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-ANCB` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch             | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-ANCB` | `cli`      | `feature/test-docs-cbt-report` | `exec/prj-0001-PJR-ANCB` | merged    | not applicable | `85ea06c5cd01199cbd476150577272c6d009a5ee` | 2026-12-16T14:17:37.210Z |
| `prj-0001:PJR-ANCB` | `vscode`   | `develop`                      | `exec/prj-0001-PJR-ANCB` | unchanged | not applicable | not applicable (no changes)                | 2026-12-16T14:17:37.210Z |

<!-- markdownlint-enable MD013 -->
