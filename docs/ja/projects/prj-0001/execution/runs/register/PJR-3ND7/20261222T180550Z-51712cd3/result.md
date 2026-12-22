---
specdojo:
  id: prj-0001:xer-pjr-3nd7-20261222t180550z-51712cd3
  type: exec-result
  task_id: PJR-3ND7
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3ND7/20261222T180550Z-51712cd3/plan.md
  started_at: "2026-12-22T18:06:06.229Z"
  completed_at: "2026-12-22T18:17:30.292Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 第 6 組の 17 件の英語版を cli:docs/en/specdojo/ に置いた（新規 13 件、`br-*` の訳し直し 4 件）。`translated_from` は今の形式で 17 件とも今の原文と一致し、`status` は draft、日本語の残りは無い。構造の検査は error なし。用語集の訳語の warning は未確認で、レビューへ申し送る。個票の作業内容と対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/br-recipe.md`: 変更
- `cli:docs/en/specdojo/rulebooks/br-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/br-sample.md`: 変更
- `cli:docs/en/specdojo/templates/br-template.md`: 変更
- `cli:docs/en/specdojo/recipes/bac-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/bes-recipe.md`: 追加
- `cli:docs/en/specdojo/rulebooks/bac-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/bdd-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/bds-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/bes-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/ccd-mermaid-rulebook.md`: 追加
- `cli:docs/en/specdojo/samples/bac-sample.md`: 追加
- `cli:docs/en/specdojo/samples/bds-sample.md`: 追加
- `cli:docs/en/specdojo/samples/bes-sample.md`: 追加
- `cli:docs/en/specdojo/samples/ccd-sample.md`: 追加
- `cli:docs/en/specdojo/templates/bac-template.md`: 追加
- `cli:docs/en/specdojo/templates/bes-template.md`: 追加

## 3. 申し送り

- `specdojo-docs-lint translation-structure` の直接の実行は承認が要り、できなかった。error は `translations.test.ts` で確かめたが、用語集の訳語の warning は見ていない。レビューで 17 件に流して確かめる。
- 用語集に無く、訳した語（業務担当者、受入対象、証跡、日次締め記録、確認版、発生境界、相関情報、詳細列挙、識別範囲など）の一覧は、訳と場所を付けて個票の対応結果に書いた。繰り返し使う語は用語集への追加を検討する。
- 英語版がまだ無い参照先の章の名前は仮の訳である。`specdojo:sample-authoring-standard` の “Maintenance rules” と、`specdojo:document-metadata-standard` の “Typed references”。英語版ができたら見出しと照合する。文書の表題を仮に訳した 9 件の一覧は個票にある。
- `bdd-rulebook` と `ccd-mermaid-rulebook` の原文は、論理名・クラス名・役割名を日本語にすると定めている。英語版も規則は「日本語」のまま訳したが、例と `ccd-sample` の図は英語である。規則を「文書の言語」へ改めるかは原文側で判断する。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-3ND7` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-3ND7` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-3ND7` | merged    | not applicable | `d27668f43ff5339325bf49d3701b998a73c05e10` | 2026-12-22T18:18:13.008Z |
| `prj-0001:PJR-3ND7` | `vscode`   | `develop`              | `exec/prj-0001-PJR-3ND7` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T18:18:13.008Z |

<!-- markdownlint-enable MD013 -->
