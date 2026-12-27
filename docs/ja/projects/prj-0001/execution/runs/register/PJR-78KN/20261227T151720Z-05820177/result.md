---
specdojo:
  id: prj-0001:xer-pjr-78kn-20261227t151720z-05820177
  type: exec-result
  task_id: PJR-78KN
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-78KN/20261227T151720Z-05820177/plan.md
  started_at: "2026-12-27T15:17:32.499Z"
  completed_at: "2026-12-27T15:30:42.726Z"
  agent: sonnet-executor
  block_reason: "parent validation failed: cli:test-unit"
---

# Edit Result

## 1. 実施内容

- プロダクトの script を `npm run &lt;script&gt; --prefix &lt;実際のパス&gt;` の形で流す案内を、task のリポジトリの案内と設定ガイドに追加しました。agent の許可設定は変えていません。
- 検証結果の照合を直し、`--prefix` が task worktree の絶対パス、`../&lt;repo&gt;`、引用符つきの値でも、そのプロダクトの検証として読むようにしました。これまではプロジェクト側の `package.json` で判定し、script が無いと誤る場合がありました。
- executor は `reporter.test.ts` と `task-repos.test.ts` を対象を絞って実行し、191 件が成功したと報告しています。
- 親の検証では `cli` の `npm run test:unit` が failed でした。それ以外の親の検証は、passed または変更の種類による適用外です。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 設定ガイド (英語) に、プロダクトの script を `npm run &lt;script&gt; --prefix &lt;実際のパス&gt;` で流す案内を反映しました。
- `cli:docs/en/specdojo/guides/exec-outcome-guide.md`: 判定ガイド (英語) を、プロダクトの script の流し方と検証の照合の変更に合わせて更新しました。
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 設定ガイド (日本語) に、プロダクトの script を `npm run &lt;script&gt; --prefix &lt;実際のパス&gt;` で流す案内を反映しました。
- `cli:docs/ja/specdojo/guides/exec-outcome-guide.md`: 判定ガイド (日本語) を、プロダクトの script の流し方と検証の照合の変更に合わせて更新しました。
- `cli:src/exec/reporter-validation-applicability.ts`: 検証の照合で、`--prefix` が task worktree のパスを指すコマンドをプロダクトの検証として判定するようにしました。以前はリポジトリ名か設定の path としか比べていませんでした。
- `cli:src/exec/task-repos.ts`: task のリポジトリの案内に、agent の権限で通る `npm run &lt;script&gt; --prefix &lt;実際のパス&gt;` の形を示すようにしました。
- `cli:tests/src/exec/reporter.test.ts`: 検証の照合の変更に合わせてテストを更新しました。
- `cli:tests/src/exec/task-repos.test.ts`: task のリポジトリの案内の変更に合わせてテストを更新しました。

## 3. 申し送り

- 親の検証の `npm run test:unit` (`cli`、関連テストのみ) が failed です。失敗したテストと原因は、reporter に渡された evidence では分かりません。出力は run の記録の `parent-validation-attempt-1-cli_test-unit.log` で確認してください。
- 統合の後に、実際の claude executor で再確認する。過去の再現で通ったのは相対パスの `--prefix` と、絶対パスの `cd` を組み合わせた形で、案内した `npm run &lt;script&gt; --prefix &lt;絶対パス&gt;` そのものは実 agent で未確認。
- 起票の案「executor の検証の照合が、対象を示さないプロダクトのコマンドをプロジェクトのコマンドと読む」: 裸の `npm run build` はプロジェクトの `package.json` で判定され、script が無いと誤って適用外になる。`--prefix "$SPECDOJO_REPO_&lt;NAME&gt;"` は環境変数の照合まで進まない。
- reporter の「build の script が無い」という誤報告の原因は照合の処理からの推定で、利用者の実行記録では確かめていない。
- CHANGELOG (区分: 修正): プロダクトリポジトリの script を流すとき、executor が agent の権限で拒まれる書き方を選んで止まることがあったため、通る書き方 (`npm run &lt;script&gt; --prefix &lt;path&gt;`) を案内するようにしました。この書き方で task worktree のパスを指した検証を、そのプロダクトの検証として判定します。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

agent の許可は広げず、許可される書き方 `npm run &lt;script&gt; --prefix &lt;実際のパス&gt;` を案内する方針にしました。あわせて、その形の検証が正しいリポジトリの検証として照合されるようにしました。
