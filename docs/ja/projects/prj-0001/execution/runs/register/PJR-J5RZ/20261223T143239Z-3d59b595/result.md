---
specdojo:
  id: prj-0001:xer-pjr-j5rz-20261223t143239z-3d59b595
  type: exec-result
  task_id: PJR-J5RZ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-J5RZ/20261223T143239Z-3d59b595/plan.md
  started_at: "2026-12-23T14:32:52.241Z"
  completed_at: "2026-12-23T17:28:12.118Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 完了条件の 19 件の英語版がそろった（16 件を新規に英訳、`xer-template.md`・`xrr-template.md`・`xrp-register-post-run-template.md` は英訳済みで変更なし）。レビューの観点の一覧の英語版も既存のものをそのまま使う。英語の review plan に鮮度の理由の文が日本語で入る不具合を `cli:src/exec/plans-core.ts` と `cli:src/exec/review-kata.ts` で直し、`cli:tests/src/exec/plan-output-locale.test.ts` に英語の review plan と result を作るテストを足した。個票の作業内容・対応結果・関連ドキュメントを更新した。確かめた成果物は英語版の雛形 19 件、観点の一覧の英語版、変更したコードとテスト、個票。未確認は親の検証に任せる型検査・lint・全件のテストと、実行が許可されなかった `translation-structure` の検査。

## 2. 変更ファイル

- `cli:src/exec/plans-core.ts`: 変更
- `cli:src/exec/review-kata.ts`: 変更
- `cli:tests/src/exec/plan-output-locale.test.ts`: 変更
- `cli:docs/en/specdojo/exec-templates/xer-condense-template.md`: 追加
- `cli:docs/en/specdojo/exec-templates/xer-cross-deliverable-dedup-template.md`: 追加
- `cli:docs/en/specdojo/exec-templates/xer-human-bootstrap-finalize-template.md`: 追加
- `cli:docs/en/specdojo/exec-templates/xer-human-draft-template.md`: 追加
- `cli:docs/en/specdojo/exec-templates/xer-human-finalize-template.md`: 追加
- `cli:docs/en/specdojo/exec-templates/xrp-common-conventions-template.md`: 追加
- `cli:docs/en/specdojo/exec-templates/xrp-freeform-template.md`: 追加
- `cli:docs/en/specdojo/exec-templates/xrp-fully-guided-template.md`: 追加
- `cli:docs/en/specdojo/exec-templates/xrp-job-template.md`: 追加
- `cli:docs/en/specdojo/exec-templates/xrp-recipe-guided-template.md`: 追加
- `cli:docs/en/specdojo/exec-templates/xrp-recipe-maintenance-template.md`: 追加
- `cli:docs/en/specdojo/exec-templates/xrp-retrofit-template.md`: 追加
- `cli:docs/en/specdojo/exec-templates/xrp-rulebook-maintenance-template.md`: 追加
- `cli:docs/en/specdojo/exec-templates/xrp-sample-maintenance-template.md`: 追加
- `cli:docs/en/specdojo/exec-templates/xrp-template-maintenance-template.md`: 追加
- `cli:docs/en/specdojo/exec-templates/xrp-template.md`: 追加

## 3. 申し送り

- 「評価結果」の英語が 2 通りある。用語集と英語版の `review-guide.md` は evaluation record、見出しの対応の表と雛形は grade result を使う。`review-guide.md` の review result の章の名前も雛形と異なる。今回は見出しの表に合わせて grade result にした。どちらにそろえるかの判断が要る。
- 用語集に無い語と訳: 鮮度 = freshness、改善指示 = improvement instructions、評価対象 = grade subject、受入観点 = acceptance viewpoint、差し戻し = send back、再計画 = replanning、磨き込み = polishing、対応記録（実装と）= record that maps / mapping、乖離 = divergence、成果物の雛形 = scaffold。用語集へ足すかの判断が要る。
- CHANGELOG に書く事項: review の plan・review と人の作業の result の雛形を英語でも用意し、`output_locale: en` で使うようにした。英語の review の plan に、評価結果の鮮度の理由が日本語で入る不具合を直した。
- `specdojo-docs-lint translation-structure` は sandbox で実行が許可されず流していない。見出し・目印・表の行数・日本語の残りは `cli:tests/src/shared/document-headings.test.ts` で、wikilink の ID の出現回数は原文との照合で確かめた。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-J5RZ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-J5RZ` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-J5RZ` | merged    | not applicable | `e7912cc5d69743b0889cda35189addf3db866d5b` | 2026-12-23T17:28:54.932Z |
| `prj-0001:PJR-J5RZ` | `vscode`   | `develop`              | `exec/prj-0001-PJR-J5RZ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T17:28:54.932Z |

<!-- markdownlint-enable MD013 -->
