---
specdojo:
  id: prj-0001:xer-pjr-gvtc-20261228t042134z-c0dd754d
  type: exec-result
  task_id: PJR-GVTC
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GVTC/20261228T042134Z-c0dd754d/plan.md
  started_at: "2026-12-28T04:22:05.955Z"
  completed_at: "2026-12-28T05:23:59.735Z"
  agent: agy-opus-executor
  block_reason: "executor validation failed or not run: npx specdojo grade plan"
---

# Edit Result

## 1. 実施内容

- 非機能要件の 8 分冊で共通に使う `nfr-recipe` を日英で作成しました。日英の rulebook 8 本ずつから宣言し、日英の `deliverables-reference.md` にリンクを足しました。
- recipe には、分冊の選び方、分冊ごとの章と表、指標の例、各章の問いをまとめています。共通の章と標準の列だけで構成される `nfr-reliability-rulebook` を代表の rulebook にしました。
- 親の検証では、`test:docs`、`test:unit`、`test:integration`、`typecheck`、`validate:schema` と、適用された lint がすべて成功しました。`lint:ts` はエラー 0 件、警告 61 件です。
- executor は、型の列の検査が終了 0（`draft` の recipe を引く警告 8 件）、prj-0001 の `catalog validate` で `nfr-recipe` の警告が 0 件、英語版の `source_hash` が日本語版と一致することを確認しました。
- 運用と性能の試し書きを目視で確認し、分母が 0 の期間、複数回の判定、時間の起点と数える対象の 3 つの抜けは無いことを確かめました。見つかった 3 点は recipe に反映しています。試し書きは recipe を作った agent 自身が行いました。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: `nfr-recipe` へのリンクを追加し、翻訳元の `source_hash` を日本語版に合わせました。
- `cli:docs/en/specdojo/rulebooks/nfr-availability-rulebook.md`: 可用性の rulebook（英語版）から `nfr-recipe` を宣言し、翻訳元の `source_hash` を日本語版に合わせました。
- `cli:docs/en/specdojo/rulebooks/nfr-integrity-rulebook.md`: 完全性の rulebook（英語版）から `nfr-recipe` を宣言し、翻訳元の `source_hash` を日本語版に合わせました。
- `cli:docs/en/specdojo/rulebooks/nfr-maintainability-rulebook.md`: 保守性の rulebook（英語版）から `nfr-recipe` を宣言し、翻訳元の `source_hash` を日本語版に合わせました。
- `cli:docs/en/specdojo/rulebooks/nfr-operations-rulebook.md`: 運用の rulebook（英語版）から `nfr-recipe` を宣言し、翻訳元の `source_hash` を日本語版に合わせました。
- `cli:docs/en/specdojo/rulebooks/nfr-performance-rulebook.md`: 性能の rulebook（英語版）から `nfr-recipe` を宣言し、翻訳元の `source_hash` を日本語版に合わせました。
- `cli:docs/en/specdojo/rulebooks/nfr-reliability-rulebook.md`: 信頼性の rulebook（英語版、代表の rulebook）から `nfr-recipe` を宣言し、翻訳元の `source_hash` を日本語版に合わせました。
- `cli:docs/en/specdojo/rulebooks/nfr-security-safety-rulebook.md`: セキュリティ・安全性の rulebook（英語版）から `nfr-recipe` を宣言し、翻訳元の `source_hash` を日本語版に合わせました。
- `cli:docs/en/specdojo/rulebooks/nfr-usability-rulebook.md`: 使用性の rulebook（英語版）から `nfr-recipe` を宣言し、翻訳元の `source_hash` を日本語版に合わせました。
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: `nfr-recipe` へのリンクを追加しました。
- `cli:docs/ja/specdojo/rulebooks/nfr-availability-rulebook.md`: 可用性の rulebook から `nfr-recipe` を宣言しました。
- `cli:docs/ja/specdojo/rulebooks/nfr-integrity-rulebook.md`: 完全性の rulebook から `nfr-recipe` を宣言しました。
- `cli:docs/ja/specdojo/rulebooks/nfr-maintainability-rulebook.md`: 保守性の rulebook から `nfr-recipe` を宣言しました。
- `cli:docs/ja/specdojo/rulebooks/nfr-operations-rulebook.md`: 運用の rulebook から `nfr-recipe` を宣言しました。
- `cli:docs/ja/specdojo/rulebooks/nfr-performance-rulebook.md`: 性能の rulebook から `nfr-recipe` を宣言しました。
- `cli:docs/ja/specdojo/rulebooks/nfr-reliability-rulebook.md`: 信頼性の rulebook（代表の rulebook）から `nfr-recipe` を宣言しました。
- `cli:docs/ja/specdojo/rulebooks/nfr-security-safety-rulebook.md`: セキュリティ・安全性の rulebook から `nfr-recipe` を宣言しました。
- `cli:docs/ja/specdojo/rulebooks/nfr-usability-rulebook.md`: 使用性の rulebook から `nfr-recipe` を宣言しました。
- `cli:vitest.docs.config.ts`: docs テストの vitest 設定を変更しました。具体的な変更内容は evidence に記載がありません。この変更により、親の検証の単体テストと結合テストは全件実行になりました。
- `cli:docs/en/specdojo/recipes/nfr-recipe.md`: 非機能要件の 8 分冊で共通に使う recipe の英語版を新規作成しました。見出しの構成、表の行数、箇条書きの数が日本語版と同じであることを確認しています。
- `cli:docs/ja/specdojo/recipes/nfr-recipe.md`: 非機能要件の 8 分冊で共通に使う recipe を新規作成しました。分冊の選び方、分冊ごとの章と表、指標の例、各章の問いをまとめ、試し書きで見つけた 3 点も反映しています。
- `cli:tests/docs/specdojo/shared-recipe.test.ts`: 代表以外の rulebook から宣言しても、カタログの検査・plan・採点が同じ recipe にたどり着くことを確かめるテストを追加しました。

## 3. 申し送り

- executor が未実行とした `shared-recipe.test.ts` について、その後の親の検証では `test:docs` と `typecheck` が成功しています。ただし、evidence の出力は一部省略されており、このテストファイル単体の結果は示されていません。
- `tmp/nfr-trial/`（試し書きの 2 ファイル）を消す。executor では `rm -r` が承認待ちで拒否された。`/tmp/` は `.gitignore` の対象で、commit には入らない。
- `cli:tests/docs/specdojo/shared-recipe.test.ts` は executor では未実行。親の `test-docs` と `typecheck` の結果で、共有の宣言での plan・採点・カタログ検査の動きを確かめる。落ちた場合は、完了条件の「正しく動くことを確かめてある」が満たされない。
- `nfr-recipe` の採点と人による確定が要る。確定までは ready の rulebook 8 本が draft の recipe を引く警告が 8 件出る。採点の記録が無い間は、`author-deliverable` の approach が `undecided` になり得る。
- recipe の採点が古いかの判定は、recipe の `rulebook` に書いた `nfr-reliability-rulebook` だけを追う。ほかの 7 本を変えても古いと判定されないため、手で採点し直すか、判定を直す項目を起こす。
- 試し書きは、recipe を作った agent が rulebook と sample を読んだ後に行った。初めて読む人や別の agent での確認は、採点で補う。
- `nfr-index-rulebook` の `recipe` は `undecided` のまま。PJR-SQNJ で要らないと判定済みで、この項目の範囲外。
- 適用外の検証（runner の判定）: `npx specdojo-docs-lint translation-structure &lt;repo:cli&gt;/docs/en/specdojo/recipes/nfr-recipe.md`（package.json の dependencies / devDependencies に 'specdojo-docs-lint' がない）
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

章と問いの多くが分冊間で共通で、分冊ごとに分けると同じ直しが 8 か所に要るため、recipe を 1 つにまとめて日英の rulebook から共有で宣言しました。recipe 側に書ける rulebook は 1 つだけなので、固有の章や列を持たない信頼性の分冊を代表にしました。
