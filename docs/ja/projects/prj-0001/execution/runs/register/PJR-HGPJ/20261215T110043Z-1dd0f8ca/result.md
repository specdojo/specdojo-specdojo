---
specdojo:
  id: prj-0001:xer-pjr-hgpj-20261215t110043z-1dd0f8ca
  type: exec-result
  task_id: PJR-HGPJ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-HGPJ/20261215T110043Z-1dd0f8ca/plan.md
  started_at: "2026-12-15T11:00:57.381Z"
  completed_at: "2026-12-15T11:12:54.010Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- K-08（検査の母集団の表と章「対象外と担保先」）、K-04（関門の例外の扱い）、K-07（照合の外に置く内部の部品のテスト）を cbt-contracts・cbt-policy・cbt-test-code の rulebook に足し、recipe・sample・template を揃えた。cbt-consistency の rulebook・sample と deliverables-reference も整合させた。cbt-test-code の recipe の major 2 件を直した。rulebook と sample は概算ですべて 5,000 字以内。status は draft のまま。個票の作業内容・対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-contracts-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-policy-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-consistency-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-contracts-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-policy-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-consistency-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-contracts-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-policy-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-test-code-sample.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-contracts-template.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-policy-template.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-test-code-template.md`: 変更

## 3. 申し送り

- 型の grade の再実行は、run の後にオーケストレーターが行う。cbt-test-code の rulebook は約 6,490 字から約 4,995 字へ全体を書き直したため、判断の抜けがないかもあわせて見る。
- PJR-6FRM の設計が読む節: 検査の母集団は契約一覧の「概要」の表（列は要求の文書・項目・扱い・理由）、照合の外の置き場はテストの実装の「テストの名前と契約」の箇条書き「内部の部品のテストの置き場（照合の外）」のコードスパン 1 つ（なければ `なし`）。「対象外と担保先」は人が読む表で、照合の条件には使わない。
- PJR-6FRM の段 1 の起票の前に設計へ反映すること: 母集団を契約一覧の表から読むか設定の `requirements` と突き合わせるか、照合の外のテストを `unlisted-test` にせず別に示すこと、表の wikilink の ID（`specdojo:bac-sample`）と tag の要求文書 ID（`bac-sample`）の対応のさせ方、例外で通しても `all_passed` を変えないこと。
- `cbt-policy`・`cbt-test-code` の rulebook と `cbt-contracts` の sample は 5,000 字の上限に近い。次に足す K-03・K-05・K-06 は `cbt-policy` への追記を含むため、先に削る箇所を決めるか上限を見直す。
- `_ASSUMPTION_:` `cbt-policy` の sample の例外の条件（検証環境の停止だけ、最長 7 日）と、`cbt-contracts` の sample の担保先は、架空の店に合わせて仮に置いた例である。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-HGPJ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-HGPJ` | `cli`      | `develop`          | `exec/prj-0001-PJR-HGPJ` | merged    | not applicable | `ef2fbdadbe6f66b3b26cb021b08f603d534be13d` | 2026-12-15T11:20:07.693Z |
| `prj-0001:PJR-HGPJ` | `vscode`   | `develop`          | `exec/prj-0001-PJR-HGPJ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-15T11:20:07.693Z |

<!-- markdownlint-enable MD013 -->
