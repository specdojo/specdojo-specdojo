---
specdojo:
  id: prj-0001:xer-pjr-c7k9-20261221t221630z-7fbc021b
  type: exec-result
  task_id: PJR-C7K9
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-C7K9/20261221T221630Z-7fbc021b/plan.md
  started_at: "2026-12-21T22:17:56.786Z"
  completed_at: "2026-12-21T22:26:06.350Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- post-review をやり直したとき、置き換えた post-review の `result.md` と同じ run の未 commit の記録を、同じ記帳の commit に入れるようにした。原因は `cli:src/exec/run/register-post-review.ts` が `scaffoldResult` の返す `supersededPaths` を捨てていたこと。PJR-1V39 の `supersededRunRecordPaths` を使い、post-review だけログも含める `includeLogs` を足した。直す前の実装で失敗する統合テスト 2 件を足し、exec 運用ガイドと個票を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:src/exec/run/register-post-review.ts`: 変更
- `cli:src/exec/run/superseded-records.ts`: 変更
- `cli:tests/src/exec/register-post-review-superseded.integration.test.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項: 修正: register の post-review をやり直すと、置き換えた post-review の `result.md`（`superseded`）が commit されず、作業ツリーに残る問題を直した。やり直した post-review の記帳の commit に、未 commit の記録とともに入れる。
- やり直した post-review の親も記帳の前に止まった場合、その前に `superseded` になった記録は、次のやり直しでも対象に入らず未 commit で残る。`scaffoldResult` は、今回 `superseded` に変えた result だけを返すため。コードを読んで分かったことで、試していない。手で commit すれば解消する。直すかは別の項目で判断する。
- 新しいテストの検査は `exec validate --records-only`（実行記録の検査）で行った。`--records-only` を付けない検査は流していない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script が無い。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-C7K9` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                                      | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-C7K9` | `cli`      | `feature/prj-0001/post-review-superseded-not-committed` | `exec/prj-0001-PJR-C7K9` | merged    | not applicable | `bb142f69f83d0d88aba714ab5296abdc130a179d` | 2026-12-21T22:26:51.070Z |
| `prj-0001:PJR-C7K9` | `vscode`   | `develop`                                               | `exec/prj-0001-PJR-C7K9` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T22:26:51.070Z |

<!-- markdownlint-enable MD013 -->
