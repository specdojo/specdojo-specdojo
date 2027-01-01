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
  completed_at: "2027-01-01T16:24:03.402Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:validate-schema, cli:test-unit"
---

# Edit Result

## 1. 実施内容

- 決める人と決める時機が書いてある印を「判断待ち」として指摘にせず、grade result の `pending_decisions` に残すようにした。`_TODO_` と、決める人か時機の無い印は major のままである。
- 文書の `status` が `draft` でも `ready` でも扱いは同じとした。前回足した `ready` を止める決まりは取り除き、人の確定の標準、レビューガイド、人の確定のテンプレートは変更前の内容に戻した。
- 印に決める人と決める時機を添える書き方をドキュメントメタ情報標準に定め、非機能要件・受入条件・影響調査の型と採点の観点、英訳をそろえた。
- `src/grade/pending-markers.ts` の読み取り用の正規表現には、宣言ごとに `i18n-exempt:` と理由を書いた。親の単体テストでは `tests/tools/check-japanese-literals.test.ts` が通った。
- 親の検証では `cli` の `validate:schema` と `test:unit` が失敗した。`validate:schema` は `docs/ja/specdojo/defaults/pm-review-viewpoints.yaml` の `/viewpoints/20` に `evidence` が無いことを指摘した。`test:unit` は 2 件の失敗で、共通観点の schema 適合と、英語の観点の `evidence` キーの確認である。
- 親の検証のうち `lint:ts`（警告のみ）、`typecheck`、`test:integration`、`test:docs`、`cli` の `lint:md:changed`・`lint:fm:changed`・`lint:mermaid`・`lint:d2` は通った。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 判断待ちの印の扱いの変更を記載し、`ready` を止める決まりに関する文は取り除いた。
- `cli:docs/en/specdojo/defaults/pm-review-viewpoints.yaml`: 英語の採点の観点を、判断待ちの印の扱いに合わせて直した。
- `cli:docs/en/specdojo/recipes/bac-recipe.md`: 受入条件の recipe（英訳）の印の書き方を、決める人と決める時機を添える形にそろえた。
- `cli:docs/en/specdojo/recipes/nfr-recipe.md`: 非機能要件の recipe（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/recipes/sac-recipe.md`: `sac` の recipe（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/references/command-reference-grade.md`: grade のコマンドリファレンス（英訳）を、判断待ちの扱いに合わせて直した。
- `cli:docs/en/specdojo/rulebooks/bac-rulebook.md`: 受入条件の rulebook（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/rulebooks/imp-business-rulebook.md`: 影響調査（業務）の rulebook（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/rulebooks/imp-data-rulebook.md`: 影響調査（データ）の rulebook（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/rulebooks/imp-interface-rulebook.md`: 影響調査（インターフェース）の rulebook（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/rulebooks/imp-operations-rulebook.md`: 影響調査（運用）の rulebook（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/rulebooks/nfr-availability-rulebook.md`: 非機能要件（可用性）の rulebook（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/rulebooks/nfr-maintainability-rulebook.md`: 非機能要件（保守性）の rulebook（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/rulebooks/nfr-performance-rulebook.md`: 非機能要件（性能）の rulebook（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/rulebooks/sac-rulebook.md`: `sac` の rulebook（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/samples/bac-sample.md`: 受入条件の sample（英訳）を、印の書き方に合わせて直した。
- `cli:docs/en/specdojo/samples/imp-business-sample.md`: 影響調査（業務）の sample（英訳）の印の書き方を直した。
- `cli:docs/en/specdojo/samples/imp-data-sample.md`: 影響調査（データ）の sample（英訳）の印の書き方を直した。
- `cli:docs/en/specdojo/samples/imp-interface-sample.md`: 影響調査（インターフェース）の sample（英訳）の印の書き方を直した。
- `cli:docs/en/specdojo/samples/imp-operations-sample.md`: 影響調査（運用）の sample（英訳）の印の書き方を直した。
- `cli:docs/en/specdojo/samples/nfr-availability-sample.md`: 非機能要件（可用性）の sample（英訳）の印の書き方を直した。
- `cli:docs/en/specdojo/samples/nfr-index-sample.md`: 非機能要件の一覧の sample（英訳）の印の書き方を直した。
- `cli:docs/en/specdojo/samples/nfr-integrity-sample.md`: 非機能要件（完全性）の sample（英訳）の印の書き方を直した。
- `cli:docs/en/specdojo/samples/nfr-maintainability-sample.md`: 非機能要件（保守性）の sample（英訳）の印の書き方を直した。
- `cli:docs/en/specdojo/samples/nfr-operations-sample.md`: 非機能要件（運用）の sample（英訳）の印の書き方を直した。
- `cli:docs/en/specdojo/samples/nfr-performance-sample.md`: 非機能要件（性能）の sample（英訳）の印の書き方を直した。
- `cli:docs/en/specdojo/samples/nfr-reliability-sample.md`: 非機能要件（信頼性）の sample（英訳）の印の書き方を直した。
- `cli:docs/en/specdojo/samples/nfr-security-safety-sample.md`: 非機能要件（セキュリティ・安全性）の sample（英訳）の印の書き方を直した。
- `cli:docs/en/specdojo/samples/nfr-usability-sample.md`: 非機能要件（使用性）の sample（英訳）の印の書き方を直した。
- `cli:docs/en/specdojo/samples/sac-sample.md`: `sac` の sample（英訳）の印の書き方を直した。
- `cli:docs/en/specdojo/standards/document-metadata-standard.md`: 印に決める人と決める時機を添える書き方（英訳）を定め、`ready` を止める追加の記述は取り除いた。
- `cli:docs/en/specdojo/standards/sample-authoring-standard.md`: sample の書き方の標準（英訳）を、印の扱いに合わせて直した。
- `cli:docs/en/specdojo/templates/bac-template.md`: 受入条件の template（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/templates/nfr-availability-template.md`: 非機能要件（可用性）の template（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/templates/nfr-index-template.md`: 非機能要件の一覧の template（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/templates/nfr-integrity-template.md`: 非機能要件（完全性）の template（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/templates/nfr-maintainability-template.md`: 非機能要件（保守性）の template（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/templates/nfr-operations-template.md`: 非機能要件（運用）の template（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/templates/nfr-performance-template.md`: 非機能要件（性能）の template（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/templates/nfr-reliability-template.md`: 非機能要件（信頼性）の template（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/templates/nfr-security-safety-template.md`: 非機能要件（セキュリティ・安全性）の template（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/templates/nfr-usability-template.md`: 非機能要件（使用性）の template（英訳）の印の書き方をそろえた。
- `cli:docs/en/specdojo/templates/sac-template.md`: `sac` の template（英訳）の印の書き方をそろえた。
- `cli:docs/en/translated-from.yaml`: 英訳の元の版の記録を更新した。
- `cli:docs/ja/specdojo/defaults/pm-review-viewpoints.yaml`: 採点の観点を、判断待ちの印の扱いに合わせて直した。親の `validate:schema` は `/viewpoints/20` の `evidence` の欠落を指摘している。
- `cli:docs/ja/specdojo/recipes/bac-recipe.md`: 受入条件の recipe の印の書き方を、決める人と決める時機を添える形にそろえた。
- `cli:docs/ja/specdojo/recipes/nfr-recipe.md`: 非機能要件の recipe の印の書き方をそろえた。
- `cli:docs/ja/specdojo/recipes/sac-recipe.md`: `sac` の recipe の印の書き方をそろえた。
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: grade のコマンドリファレンスを、判断待ちの扱いに合わせて直した。
- `cli:docs/ja/specdojo/rulebooks/bac-rulebook.md`: 受入条件の rulebook の印の書き方をそろえた。
- `cli:docs/ja/specdojo/rulebooks/imp-business-rulebook.md`: 影響調査（業務）の rulebook の印の書き方をそろえた。
- `cli:docs/ja/specdojo/rulebooks/imp-data-rulebook.md`: 影響調査（データ）の rulebook の印の書き方をそろえた。
- `cli:docs/ja/specdojo/rulebooks/imp-interface-rulebook.md`: 影響調査（インターフェース）の rulebook の印の書き方をそろえた。
- `cli:docs/ja/specdojo/rulebooks/imp-operations-rulebook.md`: 影響調査（運用）の rulebook の印の書き方をそろえた。
- `cli:docs/ja/specdojo/rulebooks/imp-test-rulebook.md`: 影響調査（テスト）の rulebook の印の書き方をそろえた。
- `cli:docs/ja/specdojo/rulebooks/nfr-availability-rulebook.md`: 非機能要件（可用性）の rulebook の印の書き方をそろえた。
- `cli:docs/ja/specdojo/rulebooks/nfr-maintainability-rulebook.md`: 非機能要件（保守性）の rulebook の印の書き方をそろえた。
- `cli:docs/ja/specdojo/rulebooks/nfr-performance-rulebook.md`: 非機能要件（性能）の rulebook の印の書き方をそろえた。
- `cli:docs/ja/specdojo/rulebooks/sac-rulebook.md`: `sac` の rulebook の印の書き方をそろえた。
- `cli:docs/ja/specdojo/samples/bac-sample.md`: 受入条件の sample を、印の書き方に合わせて直した。
- `cli:docs/ja/specdojo/samples/imp-business-sample.md`: 影響調査（業務）の sample の印の書き方を直した。
- `cli:docs/ja/specdojo/samples/imp-data-sample.md`: 影響調査（データ）の sample の印の書き方を直した。
- `cli:docs/ja/specdojo/samples/imp-interface-sample.md`: 影響調査（インターフェース）の sample の印の書き方を直した。
- `cli:docs/ja/specdojo/samples/imp-operations-sample.md`: 影響調査（運用）の sample の印の書き方を直した。
- `cli:docs/ja/specdojo/samples/imp-test-sample.md`: 影響調査（テスト）の sample の印の書き方を直した。
- `cli:docs/ja/specdojo/samples/nfr-availability-sample.md`: 非機能要件（可用性）の sample の印の書き方を直した。
- `cli:docs/ja/specdojo/samples/nfr-index-sample.md`: 非機能要件の一覧の sample の印の書き方を直した。
- `cli:docs/ja/specdojo/samples/nfr-integrity-sample.md`: 非機能要件（完全性）の sample の印の書き方を直した。
- `cli:docs/ja/specdojo/samples/nfr-maintainability-sample.md`: 非機能要件（保守性）の sample の印の書き方を直した。
- `cli:docs/ja/specdojo/samples/nfr-operations-sample.md`: 非機能要件（運用）の sample の印の書き方を直した。
- `cli:docs/ja/specdojo/samples/nfr-performance-sample.md`: 非機能要件（性能）の sample の印の書き方を直した。
- `cli:docs/ja/specdojo/samples/nfr-reliability-sample.md`: 非機能要件（信頼性）の sample の印の書き方を直した。
- `cli:docs/ja/specdojo/samples/nfr-security-safety-sample.md`: 非機能要件（セキュリティ・安全性）の sample の印の書き方を直した。
- `cli:docs/ja/specdojo/samples/nfr-usability-sample.md`: 非機能要件（使用性）の sample の印の書き方を直した。
- `cli:docs/ja/specdojo/samples/sac-sample.md`: `sac` の sample の印の書き方を直した。
- `cli:docs/ja/specdojo/standards/document-metadata-standard.md`: 印に決める人と決める時機を添える書き方を定め、判断待ちだけでも `ready` にしないという項目と禁止事項の追加は取り除いた。
- `cli:docs/ja/specdojo/standards/sample-authoring-standard.md`: sample の書き方の標準を、印の扱いに合わせて直した。
- `cli:docs/ja/specdojo/templates/bac-template.md`: 受入条件の template の印の書き方をそろえた。
- `cli:docs/ja/specdojo/templates/nfr-availability-template.md`: 非機能要件（可用性）の template の印の書き方をそろえた。
- `cli:docs/ja/specdojo/templates/nfr-index-template.md`: 非機能要件の一覧の template の印の書き方をそろえた。
- `cli:docs/ja/specdojo/templates/nfr-integrity-template.md`: 非機能要件（完全性）の template の印の書き方をそろえた。
- `cli:docs/ja/specdojo/templates/nfr-maintainability-template.md`: 非機能要件（保守性）の template の印の書き方をそろえた。
- `cli:docs/ja/specdojo/templates/nfr-operations-template.md`: 非機能要件（運用）の template の印の書き方をそろえた。
- `cli:docs/ja/specdojo/templates/nfr-performance-template.md`: 非機能要件（性能）の template の印の書き方をそろえた。
- `cli:docs/ja/specdojo/templates/nfr-reliability-template.md`: 非機能要件（信頼性）の template の印の書き方をそろえた。
- `cli:docs/ja/specdojo/templates/nfr-security-safety-template.md`: 非機能要件（セキュリティ・安全性）の template の印の書き方をそろえた。
- `cli:docs/ja/specdojo/templates/nfr-usability-template.md`: 非機能要件（使用性）の template の印の書き方をそろえた。
- `cli:docs/ja/specdojo/templates/sac-template.md`: `sac` の template の印の書き方をそろえた。
- `cli:docs/specdojo/schemas/v1/grade-result.schema.yaml`: 判断待ちを `pending_decisions` に残すための grade result の schema の変更。
- `cli:src/dashboard/dashboard.ts`: dashboard で、判断待ちと直す指摘が残る文書を見分けられるようにする対応。
- `cli:src/dashboard/messages/en.ts`: dashboard の判断待ち対応に伴う英語のメッセージの変更。
- `cli:src/dashboard/messages/ja.ts`: dashboard の判断待ち対応に伴う日本語のメッセージの変更。
- `cli:src/grade/apply.ts`: 採点結果の反映で、判断待ちの扱いに対応する変更。
- `cli:src/grade/command-plan.ts`: 判断待ちの扱いに対応する grade コマンドの変更。
- `cli:src/grade/messages/en.ts`: 判断待ちの扱いに対応する grade の英語のメッセージの変更。
- `cli:src/grade/messages/ja.ts`: 判断待ちの扱いに対応する grade の日本語のメッセージの変更。
- `cli:src/grade/plan.ts`: 判断待ちの扱いに対応する採点の plan の変更。
- `cli:src/grade/result.ts`: grade result で判断待ちを扱うための変更。
- `cli:src/grade/run.ts`: `grade run` で判断待ちを扱い、見分けられるようにする対応。
- `cli:src/review/grade.ts`: review plan などで判断待ちを見分けられるようにする対応。
- `cli:src/shared/grade-result.ts`: 共有の grade result の処理を、判断待ちに対応させる変更。
- `cli:src/shared/markdown-code.ts`: 判断待ちの印の扱いの対応に伴う、Markdown のコード部分を扱う共有処理の変更。
- `cli:src/shared/messages/en.ts`: 判断待ちの扱いに対応する共有の英語のメッセージの変更。
- `cli:src/shared/messages/ja.ts`: 判断待ちの扱いに対応する共有の日本語のメッセージの変更。
- `cli:tests/fixtures/grade-locale/en-findings.snap`: 英語の指摘の出力の期待値を更新した。
- `cli:tests/fixtures/grade-locale/ja-findings.snap`: 日本語の指摘の出力の期待値を更新した。
- `cli:tests/src/dashboard/dashboard-locale.test.ts`: dashboard の言語ごとの表示のテストを、今回の変更に合わせて直した。
- `cli:tests/src/review/grade.test.ts`: review の grade のテストを、今回の変更に合わせて直した。
- `cli:tests/src/shared/markdown-code.test.ts`: Markdown のコード部分を扱う共有処理のテストを直した。
- `cli:src/grade/pending-markers.ts`: 判断待ちの印を読み取る処理を新しく追加した。読み取り用の正規表現の宣言には `i18n-exempt:` と理由のコメントを書いた。
- `cli:tests/src/grade/pending-decisions.test.ts`: 判断待ちの扱いのテストを新しく追加した。
- `cli:tests/src/grade/pending-markers.test.ts`: 印の読み取りのテストを新しく追加した。

## 3. 申し送り

- 親の `test:unit` と `validate:schema` の失敗を直す必要がある。日本語の共通観点の `/viewpoints/20` に `evidence` が無く、`tests/src/review/viewpoints-locale.test.ts` は英語の観点にも `evidence` キーが無いことを示している。日英の `pm-review-viewpoints.yaml` を確認し、直した後に両方の検証を流し直す。
- 採点し直しは、統合の後にオーケストレーターが行う。
- 今まで機械の検査の対象外だった `_UNDECIDED_` も、決める人か決める時機が無ければ、次の採点から major になる。`ready` に上げてよいかの決まりは変えていない。
- nfr・sac・bac・imp 以外の型の sample には、決める人と決める時機の書き方をまだ反映していない。
- `tests/src/grade/pending-decisions.test.ts` は executor では実行できていない（プロジェクト側の作業場所から起動したため schema の相対パスを読めなかった）。親の `cli:test-unit` の結果で確かめる。
- `specdojo index stale-translations --strict` は、この作業で触れていない `docs/en/specdojo/guides/exec-worktree-guide.md` の 1 件だけを古いと示して終了コード 1 になった。この作業で変えた文書の英訳はすべて新しい。
- 作業用の `tmp/cw9c-fix.mjs` は、削除の許可が得られず worktree に残っている。commit の対象外で、消してよい。
- 対象 `cli:docs/en/specdojo/exec-templates/xer-human-bootstrap-finalize-template.md` は未変更: `ready` の決まりを変えないため、前回足した確認項目を取り除き、変更前の内容に戻した
- 対象 `cli:docs/en/specdojo/exec-templates/xer-human-finalize-template.md` は未変更: `ready` の決まりを変えないため、前回足した確認項目を取り除き、変更前の内容に戻した
- 対象 `cli:docs/en/specdojo/guides/review-guide.md` は未変更: `ready` の決まりを変えないため、前回足した条件を取り除き、変更前の内容に戻した
- 対象 `cli:docs/en/specdojo/standards/exec-human-finalize-standard.md` は未変更: `ready` の決まりを変えないため、前回足した記述を取り除き、変更前の内容に戻した
- 対象 `cli:docs/ja/specdojo/exec-templates/xer-human-bootstrap-finalize-template.md` は未変更: `ready` の決まりを変えないため、前回足した確認項目を取り除き、変更前の内容に戻した
- 対象 `cli:docs/ja/specdojo/exec-templates/xer-human-finalize-template.md` は未変更: `ready` の決まりを変えないため、前回足した確認項目を取り除き、変更前の内容に戻した
- 対象 `cli:docs/ja/specdojo/guides/review-guide.md` は未変更: `ready` の決まりを変えないため、前回足した条件を取り除き、変更前の内容に戻した
- 対象 `cli:docs/ja/specdojo/standards/exec-human-finalize-standard.md` は未変更: `ready` の決まりを変えないため、前回足した記述を取り除き、変更前の内容に戻した

## 4. 進め方

再開の指示に従い、前回足した `ready` の決まりに関する記述と分岐を取り除き、決める人と決める時機が書かれた印は `status` によらず判断待ちとして扱う形に直した。あわせて、読み取り用の正規表現に `i18n-exempt:` の理由を添えた。
