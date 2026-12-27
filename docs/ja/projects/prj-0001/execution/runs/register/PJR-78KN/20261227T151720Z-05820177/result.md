---
specdojo:
  id: prj-0001:xer-pjr-78kn-20261227t151720z-05820177
  type: exec-result
  task_id: PJR-78KN
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-78KN/20261227T151720Z-05820177/plan.md
  started_at: "2026-12-27T15:17:32.499Z"
  completed_at: "2026-12-27T16:22:22.305Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- プロダクトの script を `npm run &lt;script&gt; --prefix &lt;実際のパス&gt;` で流す案内を追加し、検証の照合が task worktree のパスを指すその形をプロダクトの検証として読むようにした。設定ガイドと判定ガイド (日本語・英語) と個票を更新した。許可の設定は変えていない。個票の完了条件に従い `reporter.test.ts` と `task-repos.test.ts` を対象限定で実行し、191 件が成功した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-outcome-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-outcome-guide.md`: 変更
- `cli:src/exec/reporter-validation-applicability.ts`: 変更
- `cli:src/exec/task-repos.ts`: 変更
- `cli:tests/src/exec/reporter.test.ts`: 変更
- `cli:tests/src/exec/task-repos.test.ts`: 変更

## 3. 申し送り

- 統合の後に、実際の claude executor で再確認する。過去の再現で通ったのは相対パスの `--prefix` と、絶対パスの `cd` を組み合わせた形で、案内した `npm run &lt;script&gt; --prefix &lt;絶対パス&gt;` そのものは実 agent で未確認。
- 起票の案「executor の検証の照合が、対象を示さないプロダクトのコマンドをプロジェクトのコマンドと読む」: 裸の `npm run build` はプロジェクトの `package.json` で判定され、script が無いと誤って適用外になる。`--prefix "$SPECDOJO_REPO_&lt;NAME&gt;"` は環境変数の照合まで進まない。
- reporter の「build の script が無い」という誤報告の原因は照合の処理からの推定で、利用者の実行記録では確かめていない。
- CHANGELOG (区分: 修正): プロダクトリポジトリの script を流すとき、executor が agent の権限で拒まれる書き方を選んで止まることがあったため、通る書き方 (`npm run &lt;script&gt; --prefix &lt;path&gt;`) を案内するようにしました。この書き方で task worktree のパスを指した検証を、そのプロダクトの検証として判定します。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-78KN` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                                 | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-78KN` | `cli`      | `hotfix/0.22.1`    | `feature/executor-product-npm-build-denied` | merged    | not applicable | `68093c43293f776f7e9f63415acaf5e919475242` | 2026-12-27T16:22:51.245Z |
| `prj-0001:PJR-78KN` | `vscode`   | `develop`          | `feature/executor-product-npm-build-denied` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T16:22:51.245Z |

<!-- markdownlint-enable MD013 -->
