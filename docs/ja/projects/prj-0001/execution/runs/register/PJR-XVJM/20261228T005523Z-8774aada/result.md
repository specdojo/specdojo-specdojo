---
specdojo:
  id: prj-0001:xer-pjr-xvjm-20261228t005523z-8774aada
  type: exec-result
  task_id: PJR-XVJM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XVJM/20261228T005523Z-8774aada/plan.md
  started_at: "2026-12-28T00:55:35.117Z"
  completed_at: "2026-12-28T01:26:27.808Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 親の検証で落ちたリンクの検査（cli:tests/docs/specdojo/shipped-doc-links.test.ts）を直した。linkableText が、開きと同じ数のバッククォートで閉じるコードスパンを除くようにし、コードスパンの外の wikilink が検査に残ることを確かめるテストを 1 件足した。このファイルの 4 件すべてが通った。1 回目に直した型の文書（日英各 10 件）は変えず、個票の対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/cbt-contracts-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/cbt-test-code-recipe.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cbt-contracts-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cbt-test-code-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/cbt-consistency-sample.md`: 変更
- `cli:docs/en/specdojo/samples/cbt-contracts-sample.md`: 変更
- `cli:docs/en/specdojo/samples/cbt-policy-sample.md`: 変更
- `cli:docs/en/specdojo/templates/cbt-contracts-template.md`: 変更
- `cli:docs/en/specdojo/templates/cbt-smoke-template.md`: 変更
- `cli:docs/en/specdojo/templates/cbt-test-code-template.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-contracts-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-contracts-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-consistency-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-contracts-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-policy-sample.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-contracts-template.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-smoke-template.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-test-code-template.md`: 変更
- `cli:tests/docs/specdojo/shipped-doc-links.test.ts`: 変更

## 3. 申し送り

- 直した所の Fable による見直しは PJR-604Y で行う。確定（ready への変更）は indie が判断する。
- 売上 API の 401・403 は契約の行にせず、「対象外と担保先」に理由と担保先を書いた。行にすると cbt-test-code-sample の「契約一覧に権限の契約はない」などの記述も変わるためである。見直しで妥当かを見てほしい。
- 完了条件に名前の無い 2 か所も直した。cbt-contracts-recipe の「正本の箇所」の良い例（同じ読み違いを起こす形）と、cbt-policy-sample の契約の整合の段の頻度（レビューの直し方の案にある）である。
- 「確定の後に直せること」の残り 2 件は直していない。cbt-test-code-sample の架空の検査の名前は題材の中の例で、決まりを誤る原因にならない。内部の部品のテストの置き場を設定の `internal_tests` とそろえる案内は、確定の後に足しても、すでに書いた文書が変わらない。
- CHANGELOG に書く事項の区分・文案・利用者への影響は、個票の対応結果の「CHANGELOG に書く事項」に書いた。CHANGELOG.md は変えていない。
- 英語版の rulebook と recipe の良い例は、道具では読ませていない（1 回目に読ませたのは日本語版の例）。契約一覧の sample は日英とも 1 回目に読ませた。cbt-consistency-sample は test-docs が読まない型のため、1 回目に契約一覧の相手の行と目で突き合わせた。
- 確認用のファイルが project と cli の `tmp/xvjm/` に残っている。`tmp/` は commit の対象外である。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script が無い。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-XVJM` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                          | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-XVJM` | `cli`      | `feature/next-0230` | `feature/cbt-kata-pre-confirm-fixes` | merged    | not applicable | `3c925d8f482938d432244bd49352ef900264af7b` | 2026-12-28T01:27:00.239Z |
| `prj-0001:PJR-XVJM` | `vscode`   | `develop`           | `feature/cbt-kata-pre-confirm-fixes` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T01:27:00.239Z |

<!-- markdownlint-enable MD013 -->
