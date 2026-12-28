---
specdojo:
  id: prj-0001:xer-pjr-rs77-20261228t002016z-78ad76d5
  type: exec-result
  task_id: PJR-RS77
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-RS77/20261228T002016Z-78ad76d5/plan.md
  started_at: "2026-12-28T00:20:35.628Z"
  completed_at: "2026-12-28T00:31:48.974Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 契約テストの型 5 種（20 ファイル）を全文読み、型ごとの判定・直すことの一覧・型の要点を個票の対応結果に書いた。判定は `cbt-policy` と `cbt-smoke` が確定してよい、`cbt-contracts`・`cbt-consistency`・`cbt-test-code` が直してから確定。変えたのは個票 `docs/ja/projects/prj-0001/controls/project-register/pjr-rs77-kata-confirm-review-cbt.md` だけで、型の文書・コード・`status` は変えていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 判定: `cbt-policy` 確定してよい、`cbt-contracts` 直してから確定、`cbt-consistency` 直してから確定、`cbt-smoke` 確定してよい、`cbt-test-code` 直してから確定。「indie が決める」に当たる型は無い。型ごとの理由と型の要点は個票の「対応結果」にある。
- 直すこと 1（`cbt-contracts`）: `cli:docs/ja/specdojo/rulebooks/cbt-contracts-rulebook.md` の 81 行に「文書は wikilink で書く。wikilink にできない未同梱の文書は先頭のコードスパンに書く」を足し、114〜116 行の良い例と `cli:docs/ja/specdojo/templates/cbt-contracts-template.md` の 42 行をそろえる。道具（`cli:src/test-docs/cbt/contracts.ts` の 88〜108 行）は wikilink が無いと先頭のコードスパンを文書として読むため、良い例のとおりに書くと `unknown-source` になる。
- 直すこと 2（`cbt-consistency`）: `cli:docs/ja/specdojo/samples/cbt-consistency-sample.md` の 32〜38 行に、印刷コマンド連携仕様の `files.inputs`・`execution.max_parallel`・`execution.timeout_seconds` と売上 API の `429`・`500` を、CLI 仕様の印刷の頼み方・再送の扱いと突き合わせる両立性の行（手段は文書間の照合）を足す。44〜47 行の人の確認の記録にも行を足し、57 行のメモを消す。`cli:docs/ja/specdojo/samples/cbt-policy-sample.md` の 41 行の頻度もそろえる。前の採点の minor の指摘 F006 と同じ箇所が残っている。
- 直すこと 3（`cbt-test-code`）: `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md` の 70・72 行と `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md` の 102 行に、tag の `&lt;要求文書ID&gt;` は `specdojo.id` から修飾を除いた短い ID であることと、下位の項目の書式（例: `@req:bac-checkout:BAC-01:C-01`）を足す。お勧めは、道具を変えずに今の短い ID を決まりに書く案 A。修飾つきの ID も書けるようにする案 B は、既にある tag の書き直しになる。
- 次のアクション: 直すこと 3 件を直すかは indie が決める。直す場合は別の項目で `cli` の型の文書を直し、`ready` への変更はその後に indie が行う。
- 確定の後に直せること（判定に入れていない）: template 2 件の「メモ / 将来課題」の案内の違い、`cbt-contracts-sample` に売上 API の `401`・`403` の行も理由も無いこと、`cbt-test-code-sample` の CI の検査が架空の script であること、内部の部品のテストの置き場を文書と道具の設定 `internal_tests` の 2 か所に書くこと。
- 個票の「作業内容」の表は、起票時の雛形の 2 行（再現を試す、直してテストを足す）がこの項目に合わなかったため、実際の作業に書き換えて 3 行とも `done` にした。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-RS77` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                       | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------- | --------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-RS77` | `cli`      | `feature/next-0230` | `feature/kata-confirm-review-cbt` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T00:32:32.284Z |
| `prj-0001:PJR-RS77` | `vscode`   | `develop`           | `feature/kata-confirm-review-cbt` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T00:32:32.284Z |

<!-- markdownlint-enable MD013 -->
