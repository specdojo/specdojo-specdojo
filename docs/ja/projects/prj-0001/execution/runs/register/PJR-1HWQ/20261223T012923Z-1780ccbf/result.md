---
specdojo:
  id: prj-0001:xer-pjr-1hwq-20261223t012923z-1780ccbf
  type: exec-result
  task_id: PJR-1HWQ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1HWQ/20261223T012923Z-1780ccbf/plan.md
  started_at: "2026-12-23T01:29:32.753Z"
  completed_at: "2026-12-23T01:41:57.253Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- draft の英訳第 9 組の 14 件を cli:docs/en/specdojo/ に作成し、個票の作業内容と対応結果を更新した。表の行数と全体の行数は原文と照合済み。構造の検査と lint は親の検証に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/mip-index-recipe.md`: 追加
- `cli:docs/en/specdojo/rulebooks/imp-business-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/imp-data-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/imp-interface-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/imp-operations-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/mip-index-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/mm-rulebook.md`: 追加
- `cli:docs/en/specdojo/samples/imp-business-sample.md`: 追加
- `cli:docs/en/specdojo/samples/imp-data-sample.md`: 追加
- `cli:docs/en/specdojo/samples/imp-interface-sample.md`: 追加
- `cli:docs/en/specdojo/samples/imp-operations-sample.md`: 追加
- `cli:docs/en/specdojo/samples/mip-index-sample.md`: 追加
- `cli:docs/en/specdojo/samples/mm-sample.md`: 追加
- `cli:docs/en/specdojo/templates/mip-index-template.md`: 追加

## 3. 申し送り

- 構造の検査（cli の test:docs）と lint は executor では流しておらず、親の検証で確かめる。用語の警告の一覧は orchestrator が流して確かめる。
- 用語の警告に出ることがある訳: 影響調査の「影響度」は、用語集の訳 influence がステークホルダー分析の意味のため、pjr-rulebook の既訳に合わせて degree of impact とした。個別の個票を指す「決定記録」は decision log ではなく decision ticket とした。
- 残した日本語: 影響調査の作成ルール 4 件の許可値（要・否・高・中・低・実施・代替・見送り・受入・条件付き受入）と、imp-business-sample.md の要・否。翻訳標準に従いバッククォートの中の値を残し、直後に英語を添えた。
- 用語集に無い語・訳・場所の一覧は、個票の対応結果の表に書いた（例: 変更要否 need for change、優先対応 priority response、障害波及 failure propagation、成功条件 success condition、判定点 decision point、保留事項 pending matter）。
- 英語版がまだ無い参照先: specdojo:dmd-rulebook（mip-index-rulebook.md が挙げる章を Position in the documentation、Conditions for not creating a verification plan、Verification method、Migration procedure と訳した。英語版ができたら見出しと照らす）、specdojo:ifx-index-sample、specdojo:ifx-msg-sample（imp-interface-sample.md が文書名と I/F 名を挙げる）。
- 原文で気づいた点（原文は変えず、書かれているとおりに訳した）: imp-interface-sample.md の仮定が、廃止された「影響調査（テスト）」を挙げている。imp-data-rulebook.md と imp-operations-rulebook.md の良い例にある「本文要件の4観点」は、実際には記述ガイドの「影響分析サマリ」で定めている。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-1HWQ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-1HWQ` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-1HWQ` | merged    | not applicable | `75240e5c1d3cc60ad9b17bcc2d8ef98786727115` | 2026-12-23T01:42:37.329Z |
| `prj-0001:PJR-1HWQ` | `vscode`   | `develop`              | `exec/prj-0001-PJR-1HWQ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T01:42:37.329Z |

<!-- markdownlint-enable MD013 -->
