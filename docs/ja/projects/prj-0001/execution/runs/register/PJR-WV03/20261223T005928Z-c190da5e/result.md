---
specdojo:
  id: prj-0001:xer-pjr-wv03-20261223t005928z-c190da5e
  type: exec-result
  task_id: PJR-WV03
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-WV03/20261223T005928Z-c190da5e/plan.md
  started_at: "2026-12-23T00:59:45.162Z"
  completed_at: "2026-12-23T01:14:20.939Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 第 5 組の英語版 16 件を原文と 1 文ずつ照合し、英語だけでも通読した。13 件で意味・範囲・足しすぎ 19 か所と読みやすさ 29 か所を直し、テンプレート 3 件は直しなし。強さ・数値の食い違いと抜けはなし。日本語の残りは 0 行。対比の表・直さなかった判断・決まりの案・原文の側の食い違いを個票の対応結果に書いた。構造の検査と Markdown の lint は executor から流せず、親の検証に任せた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/bps-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/cbt-consistency-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/cbt-contracts-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/cbt-policy-recipe.md`: 変更
- `cli:docs/en/specdojo/rulebooks/bes-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/bps-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cbt-consistency-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cbt-contracts-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cbt-policy-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/bes-index-sample.md`: 変更
- `cli:docs/en/specdojo/samples/bps-sample.md`: 変更
- `cli:docs/en/specdojo/samples/cbt-consistency-sample.md`: 変更
- `cli:docs/en/specdojo/samples/cbt-contracts-sample.md`: 変更

## 3. 申し送り

- 構造の検査（`specdojo-docs-lint translation-structure` と `cli:tests/docs/specdojo/translations.test.ts`）と Markdown・frontmatter の lint は、executor の sandbox で流せなかった。親の検証（`cli:test-docs`・`cli:lint-md-changed`・`cli:lint-fm-changed`・`lint-md-changed`）に任せる。見出し・表の行数と列数・リンク・コードブロック・`translated_from` は変えていない。
- cli の作業ツリーの git の状態（ブランチと HEAD、第 5 組の英訳が `feature/v0.20.0-i18n` に入っていること）は、executor から git を流せず確かめていない。16 件の英語版と `translated_from` があることはファイルで確かめた。
- 用語の警告の一覧は orchestrator が流して見る。
- 直さなかった判断（要確認）: 契約一覧の型のバッククォートの中の値と節・列の名前（`Population`・`Excluded`・`All`・`Own`・`Counterpart`・`Syntax`・`Source of truth` など）は英語のままにした。翻訳標準の「訳さないもの」は日本語を残して説明を添えると定めるが、これらは `specdojo test-docs` が言語ごとの名前で読む入力で、`cli:src/test-docs/messages/en.ts` と一致している。契約の整合性の確認の値（`compatibility` など）は道具が読む値ではないが、英語版の完成例とテンプレートに合わせて英語のままにした。
- 翻訳標準に足す決まりの案: (1) 「対応のない〜」は `... that nothing corresponds to` とし、`counterpart` は「相手」の訳にだけ使う（作成レシピ 4 件）。(2) 「〜を突き合わせの対象にする」は `takes ... as the targets of its comparisons` とし、`compares A and B` にしない（作成ルール 2 件）。(3) 道具が言語ごとの名前で読む節・列・値は、バッククォートの中でもその言語の名前で書き、日本語を残す決まりの対象から除く（契約一覧の型 4 件）。
- 用語集に足す決まりの案: (1) 用語集の完成例 `gl-sample.yaml` に「販売中」= `currently being sold`（`on sale` は値引き販売と読める、2 件）。(2) Contract-Based Testing の語（自分の契約 own contract、相手の契約 counterpart contract、段 stage、関門 gate、突き合わせ comparison、両立性 compatibility、詳細化 refinement、代役 stand-in、導通テスト smoke test、接点 interface、道筋 journey、検査 automated check、人の確認の記録 record of a human check、担保先 where it is covered）。10 件で繰り返し使うが用語集になく、今は `cli:src/test-docs/messages/en.ts` と訳文だけが訳語をそろえている。
- 原文の側の食い違い（直していない）: (1) `cli:docs/ja/specdojo/recipes/cbt-contracts-recipe.md` の「深掘り手順」に導入の文が 2 つ並び、前の文は手順の中身と合わない。(2) `cli:docs/ja/specdojo/rulebooks/cbt-contracts-rulebook.md` の「本文要件」の表で「契約一覧」「対象外と担保先」の行が「列は次の小節に従う」と書くが、すぐ次の小節は「検査の母集団の表」である。(3) `cli:docs/ja/specdojo/rulebooks/cbt-policy-rulebook.md` の「本文要件」の表の「提出する試験の記録」の行に、同じ文書の節と作成レシピにある承認者が抜けている。(4) `cli:docs/ja/specdojo/rulebooks/bes-index-rulebook.md` がイベント名を「過去形の日本語名」と定め、英語で書く成果物での扱いが原文にない（英語版は Japanese name のまま）。
- 英語版がまだ無い参照先（英訳が入ったら、訳文で挙げている章の名前を照合する）: `specdojo:cbt-test-code-rulebook`（Test names and contracts、Records of tests performed by people）、`specdojo:opr-rulebook`（Acceptance check of operations work）、`specdojo:clis-sample`（Input information、Output information、Decisions on exit、Operations and command references、Representative displays and the user's next step）、`specdojo:cbt-policy-sample` と `specdojo:cbt-policy-template`（How to divide contracts、Stages and gates、What people check）。ほかの一覧は個票の対応結果にある。
- 一時ファイルは作っていない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` の script がない。個票には Markdown リンクを書いていないことを検索で確かめた。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-WV03` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-WV03` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-WV03` | merged    | not applicable | `91e0e62dae564afac5c914c9941b51bc7333df3d` | 2026-12-23T01:15:01.097Z |
| `prj-0001:PJR-WV03` | `vscode`   | `develop`              | `exec/prj-0001-PJR-WV03` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T01:15:01.097Z |

<!-- markdownlint-enable MD013 -->
