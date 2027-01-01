---
specdojo:
  id: prj-0001:xer-pjr-cw9c-20270101t153833z-e47d5f37
  type: exec-result
  task_id: PJR-CW9C
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CW9C/20270101T153833Z-e47d5f37/plan.md
  started_at: "2027-01-01T15:38:43.147Z"
  completed_at: "2027-01-01T16:07:29.793Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-unit"
---

# Edit Result

## 1. 実施内容

- 決める人と決める時機が書かれた `_UNDECIDED_`・`_ASSUMPTION_` は判断待ちとし、採点で major にしない扱いにそろえた。`_TODO_` と、決める人か決める時機が無い印は major とする。
- executor の報告によると、判断待ちは grade result の `pending_decisions` に残し、`grade run`・`grade list`・dashboard・review plan に示す。
- 印の正本、観点 `vp-qe-config-validity`、nfr・sac・bac・imp の型、レビューガイド、確定のチェックリストと英訳をそろえた。あわせてテストと CHANGELOG を足し、個票を更新した。
- 親 runner の `npm run test:unit` は失敗した。`tests/tools/check-japanese-literals.test.ts` の 1 件が、新規の `src/grade/pending-markers.ts` にある日本語を含む正規表現などを検出している（ほかは 10514 件成功、5 件スキップ）。型検査、`lint:ts`、`test:integration`、`test:docs`、`validate:schema` は成功した。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 判断待ちの印を採点で扱う今回の変更を追記した。
- `cli:docs/en/specdojo/defaults/pm-review-viewpoints.yaml`: 観点の変更に対応する英訳を更新した。
- `cli:docs/en/specdojo/exec-templates/xer-human-bootstrap-finalize-template.md`: 確定のチェックリストの英訳を更新した。
- `cli:docs/en/specdojo/exec-templates/xer-human-finalize-template.md`: 確定のチェックリストの英訳を更新した。
- `cli:docs/en/specdojo/guides/review-guide.md`: レビューガイドの英訳を更新した。
- `cli:docs/en/specdojo/recipes/bac-recipe.md`: bac の recipe の英訳を更新した。
- `cli:docs/en/specdojo/recipes/nfr-recipe.md`: nfr の recipe の英訳を更新した。
- `cli:docs/en/specdojo/recipes/sac-recipe.md`: sac の recipe の英訳を更新した。
- `cli:docs/en/specdojo/references/command-reference-grade.md`: grade のコマンドリファレンスの英訳を更新した。
- `cli:docs/en/specdojo/rulebooks/bac-rulebook.md`: bac の rulebook の英訳を更新した。
- `cli:docs/en/specdojo/rulebooks/imp-business-rulebook.md`: imp-business の rulebook の英訳を更新した。
- `cli:docs/en/specdojo/rulebooks/imp-data-rulebook.md`: imp-data の rulebook の英訳を更新した。
- `cli:docs/en/specdojo/rulebooks/imp-interface-rulebook.md`: imp-interface の rulebook の英訳を更新した。
- `cli:docs/en/specdojo/rulebooks/imp-operations-rulebook.md`: imp-operations の rulebook の英訳を更新した。
- `cli:docs/en/specdojo/rulebooks/nfr-availability-rulebook.md`: 可用性の nfr の rulebook の英訳を更新した。
- `cli:docs/en/specdojo/rulebooks/nfr-maintainability-rulebook.md`: 保守性の nfr の rulebook の英訳を更新した。
- `cli:docs/en/specdojo/rulebooks/nfr-performance-rulebook.md`: 性能の nfr の rulebook の英訳を更新した。
- `cli:docs/en/specdojo/rulebooks/sac-rulebook.md`: sac の rulebook の英訳を更新した。
- `cli:docs/en/specdojo/samples/bac-sample.md`: bac の sample の英訳を更新した。
- `cli:docs/en/specdojo/samples/imp-business-sample.md`: imp-business の sample の英訳を更新した。
- `cli:docs/en/specdojo/samples/imp-data-sample.md`: imp-data の sample の英訳を更新した。
- `cli:docs/en/specdojo/samples/imp-interface-sample.md`: imp-interface の sample の英訳を更新した。
- `cli:docs/en/specdojo/samples/imp-operations-sample.md`: imp-operations の sample の英訳を更新した。
- `cli:docs/en/specdojo/samples/nfr-availability-sample.md`: 可用性の nfr の sample の英訳を更新した。
- `cli:docs/en/specdojo/samples/nfr-index-sample.md`: nfr-index の sample の英訳を更新した。
- `cli:docs/en/specdojo/samples/nfr-integrity-sample.md`: 完全性の nfr の sample の英訳を更新した。
- `cli:docs/en/specdojo/samples/nfr-maintainability-sample.md`: 保守性の nfr の sample の英訳を更新した。
- `cli:docs/en/specdojo/samples/nfr-operations-sample.md`: 運用性の nfr の sample の英訳を更新した。
- `cli:docs/en/specdojo/samples/nfr-performance-sample.md`: 性能の nfr の sample の英訳を更新した。
- `cli:docs/en/specdojo/samples/nfr-reliability-sample.md`: 信頼性の nfr の sample の英訳を更新した。
- `cli:docs/en/specdojo/samples/nfr-security-safety-sample.md`: セキュリティ・安全性の nfr の sample の英訳を更新した。
- `cli:docs/en/specdojo/samples/nfr-usability-sample.md`: 使用性の nfr の sample の英訳を更新した。
- `cli:docs/en/specdojo/samples/sac-sample.md`: sac の sample の英訳を更新した。
- `cli:docs/en/specdojo/standards/document-metadata-standard.md`: ドキュメントメタ情報標準の英訳を更新した。
- `cli:docs/en/specdojo/standards/exec-human-finalize-standard.md`: human finalize 実行標準の英訳を更新した。
- `cli:docs/en/specdojo/standards/sample-authoring-standard.md`: sample 作成標準の英訳を更新した。
- `cli:docs/en/specdojo/templates/bac-template.md`: bac の template の英訳を更新した。
- `cli:docs/en/specdojo/templates/nfr-availability-template.md`: 可用性の nfr の template の英訳を更新した。
- `cli:docs/en/specdojo/templates/nfr-index-template.md`: nfr-index の template の英訳を更新した。
- `cli:docs/en/specdojo/templates/nfr-integrity-template.md`: 完全性の nfr の template の英訳を更新した。
- `cli:docs/en/specdojo/templates/nfr-maintainability-template.md`: 保守性の nfr の template の英訳を更新した。
- `cli:docs/en/specdojo/templates/nfr-operations-template.md`: 運用性の nfr の template の英訳を更新した。
- `cli:docs/en/specdojo/templates/nfr-performance-template.md`: 性能の nfr の template の英訳を更新した。
- `cli:docs/en/specdojo/templates/nfr-reliability-template.md`: 信頼性の nfr の template の英訳を更新した。
- `cli:docs/en/specdojo/templates/nfr-security-safety-template.md`: セキュリティ・安全性の nfr の template の英訳を更新した。
- `cli:docs/en/specdojo/templates/nfr-usability-template.md`: 使用性の nfr の template の英訳を更新した。
- `cli:docs/en/specdojo/templates/sac-template.md`: sac の template の英訳を更新した。
- `cli:docs/en/translated-from.yaml`: 英訳の更新に合わせて、翻訳元の記録を更新した。
- `cli:docs/ja/specdojo/defaults/pm-review-viewpoints.yaml`: 観点 `vp-qe-config-validity` の文を改め、判断待ちの印と major にする印の扱いをそろえた。
- `cli:docs/ja/specdojo/exec-templates/xer-human-bootstrap-finalize-template.md`: 確定のチェックリストを、判断待ちの印の扱いに合わせた。
- `cli:docs/ja/specdojo/exec-templates/xer-human-finalize-template.md`: 確定のチェックリストを、判断待ちの印の扱いに合わせた。
- `cli:docs/ja/specdojo/guides/review-guide.md`: レビューガイドを、判断待ちの印の扱いに合わせた。
- `cli:docs/ja/specdojo/recipes/bac-recipe.md`: bac の recipe の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/recipes/nfr-recipe.md`: nfr の recipe の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/recipes/sac-recipe.md`: sac の recipe の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: grade の判断待ちの扱いに合わせて、コマンドリファレンスを更新した。
- `cli:docs/ja/specdojo/rulebooks/bac-rulebook.md`: bac の rulebook の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/rulebooks/imp-business-rulebook.md`: imp-business の rulebook の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/rulebooks/imp-data-rulebook.md`: imp-data の rulebook の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/rulebooks/imp-interface-rulebook.md`: imp-interface の rulebook の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/rulebooks/imp-operations-rulebook.md`: imp-operations の rulebook の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/rulebooks/imp-test-rulebook.md`: imp-test の rulebook の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/rulebooks/nfr-availability-rulebook.md`: 可用性の nfr の rulebook の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/rulebooks/nfr-maintainability-rulebook.md`: 保守性の nfr の rulebook の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/rulebooks/nfr-performance-rulebook.md`: 性能の nfr の rulebook の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/rulebooks/sac-rulebook.md`: sac の rulebook の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/samples/bac-sample.md`: bac の sample の印の記述を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/samples/imp-business-sample.md`: imp-business の sample の印の記述を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/samples/imp-data-sample.md`: imp-data の sample の印の記述を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/samples/imp-interface-sample.md`: imp-interface の sample の印の記述を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/samples/imp-operations-sample.md`: imp-operations の sample の印の記述を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/samples/imp-test-sample.md`: imp-test の sample の印の記述を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/samples/nfr-availability-sample.md`: 可用性の nfr の sample の印の記述を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/samples/nfr-index-sample.md`: nfr-index の sample の印の記述を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/samples/nfr-integrity-sample.md`: 完全性の nfr の sample の印の記述を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/samples/nfr-maintainability-sample.md`: 保守性の nfr の sample の印の記述を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/samples/nfr-operations-sample.md`: 運用性の nfr の sample の印の記述を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/samples/nfr-performance-sample.md`: 性能の nfr の sample の印の記述を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/samples/nfr-reliability-sample.md`: 信頼性の nfr の sample の印の記述を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/samples/nfr-security-safety-sample.md`: セキュリティ・安全性の nfr の sample の印の記述を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/samples/nfr-usability-sample.md`: 使用性の nfr の sample の印の記述を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/samples/sac-sample.md`: sac の sample の印の記述を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/standards/document-metadata-standard.md`: 決める人と決める時機を書く目印の扱いに合わせて、標準を更新した。
- `cli:docs/ja/specdojo/standards/exec-human-finalize-standard.md`: 判断待ちの印の扱いに合わせて、確定の作業の標準を更新した。
- `cli:docs/ja/specdojo/standards/sample-authoring-standard.md`: 判断待ちの印の扱いに合わせて、sample の作成標準を更新した。
- `cli:docs/ja/specdojo/templates/bac-template.md`: bac の template の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/templates/nfr-availability-template.md`: 可用性の nfr の template の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/templates/nfr-index-template.md`: nfr-index の template の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/templates/nfr-integrity-template.md`: 完全性の nfr の template の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/templates/nfr-maintainability-template.md`: 保守性の nfr の template の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/templates/nfr-operations-template.md`: 運用性の nfr の template の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/templates/nfr-performance-template.md`: 性能の nfr の template の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/templates/nfr-reliability-template.md`: 信頼性の nfr の template の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/templates/nfr-security-safety-template.md`: セキュリティ・安全性の nfr の template の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/templates/nfr-usability-template.md`: 使用性の nfr の template の印の書き方を、新しい扱いにそろえた。
- `cli:docs/ja/specdojo/templates/sac-template.md`: sac の template の印の書き方を、新しい扱いにそろえた。
- `cli:docs/specdojo/schemas/v1/grade-result.schema.yaml`: 判断待ちを残す `pending_decisions` に合わせて、grade result の schema を更新した。
- `cli:src/dashboard/dashboard.ts`: dashboard に判断待ちを示すようにした。
- `cli:src/dashboard/messages/en.ts`: dashboard の判断待ちの表示に合わせて、英語のメッセージを更新した。
- `cli:src/dashboard/messages/ja.ts`: dashboard の判断待ちの表示に合わせて、日本語のメッセージを更新した。
- `cli:src/grade/apply.ts`: 判断待ちの扱いに対応する、採点結果の反映処理の変更。
- `cli:src/grade/command-plan.ts`: 判断待ちの扱いに対応する、grade の計画まわりの変更。
- `cli:src/grade/messages/en.ts`: 判断待ちの扱いに合わせて、grade の英語のメッセージを更新した。
- `cli:src/grade/messages/ja.ts`: 判断待ちの扱いに合わせて、grade の日本語のメッセージを更新した。
- `cli:src/grade/plan.ts`: 判断待ちの扱いに対応する、採点の plan の変更。
- `cli:src/grade/result.ts`: 判断待ちを採点の結果に残す扱いに対応した。
- `cli:src/grade/run.ts`: `grade run` で判断待ちを扱い、示すようにした。
- `cli:src/review/grade.ts`: review plan に判断待ちを示す扱いに対応した。
- `cli:src/shared/grade-result.ts`: grade result の判断待ちの項目に対応した。
- `cli:src/shared/markdown-code.ts`: 今回の印の扱いに伴う、Markdown のコード部分を扱う共通処理の変更。
- `cli:src/shared/messages/en.ts`: 判断待ちの扱いに合わせて、共通の英語のメッセージを更新した。
- `cli:src/shared/messages/ja.ts`: 判断待ちの扱いに合わせて、共通の日本語のメッセージを更新した。
- `cli:tests/fixtures/grade-locale/en-findings.snap`: 今回の変更に合わせて、英語の指摘の期待値を更新した。
- `cli:tests/fixtures/grade-locale/ja-findings.snap`: 今回の変更に合わせて、日本語の指摘の期待値を更新した。
- `cli:tests/src/dashboard/dashboard-locale.test.ts`: dashboard の表示の変更に合わせて、テストを更新した。
- `cli:tests/src/review/grade.test.ts`: review の判断待ちの扱いに合わせて、テストを更新した。
- `cli:tests/src/shared/markdown-code.test.ts`: Markdown のコード部分を扱う処理の変更に合わせて、テストを更新した。
- `cli:src/grade/pending-markers.ts`: 新規追加。未決・仮置きの印を扱う処理。親 runner の `test:unit` では、このファイルの日本語を含む正規表現などが検査に検出された。
- `cli:tests/src/grade/pending-decisions.test.ts`: 新規追加。判断待ちの扱いのテスト。
- `cli:tests/src/grade/pending-markers.test.ts`: 新規追加。未決・仮置きの印の扱いのテスト。

## 3. 申し送り

- 親 runner の `npm run test:unit` が失敗しているため、修正が必要。`tests/tools/check-japanese-literals.test.ts` が `src/grade/pending-markers.ts` の 50 行目から 68 行目にある 7 件のリテラルを、メッセージ表を使うパスに戻った日本語リテラルの検査として検出している。
- 採点し直しは、統合の後にオーケストレーターが行う。
- 決める人か決める時機の無い `_UNDECIDED_` と、`status: ready` の成果物に残る `_UNDECIDED_` は、次の採点から新しく major になる。既存の成果物は、再採点の前に書き足すと指摘を減らせる。
- 観点 `vp-qe-config-validity` の文が変わったため、review の前の鮮度の判定で既存の採点結果が古いと出ることがある。
- nfr・sac・bac・imp 以外の型の sample には、決める人と決める時機の書き方をまだ反映していない。
- 文書サイトの grade の要約には判断待ちの件数を出していない。必要なら別の項目で足す。
- 作業用の `tmp/headers.mjs`・`tmp/changed.txt`・`tmp/hashes.txt` は、削除に承認が要るため残した。git の管理外で commit の対象ではない。

## 4. 進め方

型と採点の食い違いは、決める人と決める時機が書かれた `_UNDECIDED_`・`_ASSUMPTION_` を判断待ちとして指摘にせず、`_TODO_` と不完全な印を major とする形でそろえた。判断待ちは結果に残して表示し、確定済みの文書に残る `_UNDECIDED_` は次の採点から major とする。
