---
specdojo:
  id: prj-0001:xer-pjr-gbbn-20261229t080859z-3f275b10
  type: exec-result
  task_id: PJR-GBBN
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GBBN/20261229T080859Z-3f275b10/plan.md
  started_at: "2026-12-29T08:09:31.711Z"
  completed_at: "2026-12-29T08:33:16.855Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 型の文書だけの commit で、その種類の文書を読むテストだけを選んで流す道具 `cli:tools/test-for-commit.mjs` とテストを足した。流す件数は `templates` で 365/679（54%）、`exec-templates` で 352/679（52%）。`cli:lefthook.yml` は保護された設定のため変えておらず、人が 1 行を置き換えるまで hook は全件を流す。

## 2. 変更ファイル

- `cli:tests/tools/test-for-commit.test.ts`: 追加
- `cli:tools/test-for-commit.d.mts`: 追加
- `cli:tools/test-for-commit.mjs`: 追加

## 3. 申し送り

- 保護された設定の変更案（未適用、個票の作業 3 は `open`）: `cli:lefthook.yml` の pre-commit の `test` で、`run: npm test` を `run: node --import tsx tools/test-for-commit.mjs` に置き換える。`glob` は変えない。置き換えるまで hook は今までどおり全件を流し、完了条件の 1 つ目は hook の動作としては満たされない。
- 置き換えた後の確かめ: template だけを stage して `node --import tsx tools/test-for-commit.mjs --list` を流すと、テストを動かさずに選ばれる一覧を確かめられる。コードも一緒に stage すると全件になり、理由が表示される。
- 件数（テストのファイル数、全件 679）: `templates` は 365 件で 54%（単体 227、統合 138）、`exec-templates` は 352 件で 52%（単体 218、統合 134）。時間の短縮は測っていない。統合テストの 7 割ほどが残るため、短縮は件数の比より小さい見込み。
- 守りへの影響: GitHub の検査、`check:release`、`npm test` は変えておらず全件のまま。弱まるのは文書だけの commit の hook だけで、パスの組み立て方によっては文書を読むテストを見落としうる。その場合は GitHub の検査か `check:release` で見つかる。
- さらに減らす案: テストが実際に開いた文書を全件の実行の時に記録し、その記録で選ぶ。置き換えた後の時間を見て、足りなければ別の項目で扱う。
- 完了条件は executor がテストを流さないこととしているが、件数の測定と、足したテスト 1 ファイルの確認だけは vitest で動かした（足したテストは成功）。全件のテスト、型検査、lint は流しておらず、親の検証で確かめる。
- 測定用の一時ファイルが `cli:tmp/gbbn/` と project の `tmp/measure.ts` に残っている。削除の許可がなく消せなかった。どちらも commit の対象外。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-GBBN` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                    | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-GBBN` | `cli`      | `feature/next-0230` | `feature/docs-only-test-scope` | merged    | not applicable | `d683f9798766575cab7a485f8ea3d455002231dc` | 2026-12-29T08:33:43.421Z |
| `prj-0001:PJR-GBBN` | `vscode`   | `develop`           | `feature/docs-only-test-scope` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T08:33:43.421Z |

<!-- markdownlint-enable MD013 -->
