---
specdojo:
  id: prj-0001:xer-pjr-96mj-20261223t013246z-073dc633
  type: exec-result
  task_id: PJR-96MJ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-96MJ/20261223T013246Z-073dc633/plan.md
  started_at: "2026-12-23T01:32:57.430Z"
  completed_at: "2026-12-23T01:46:45.917Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 第 8 組の 15 件を原文と照合し、英語だけで通読して 12 件に計 37 か所を直した（読みやすさだけ 25、意味・範囲・訳語 12）。強さの誤りはなし。訳し残しはなく、英語版のある参照先の章名は一致した。対比表・直さなかった判断・原文側の論点・決まりの案は個票の対応結果に記録した。cli 側の整形・lint・構造の検査は executor では流せず、親の検証に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/dmd-recipe.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cpd-mermaid-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cxd-mermaid-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/dct-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/dmd-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/gl-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/ifx-api-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/ifx-cmd-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/ifx-msg-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/dmd-index-sample.md`: 変更
- `cli:docs/en/specdojo/samples/dss-sample.md`: 変更
- `cli:docs/en/specdojo/templates/dmd-template.md`: 変更

## 3. 申し送り

- cli 側の Prettier・Markdown lint・構造の検査（`translation-structure`、`cli:tests/docs/specdojo/translations.test.ts`）は executor の環境で流せなかった。親の検証（`cli:lint-md-changed`・`cli:test-docs` など）と orchestrator に任せる。個票の作業内容の行 4 はこの理由で `open` のままにしてある。
- Prettier を流せなかったため、幅が変わった表のセル（`dct-rulebook.md`・`dmd-rulebook.md`・`dmd-recipe.md`・`dmd-index-sample.md`・`dss-sample.md`・`gl-rulebook.md`・`ifx-cmd-rulebook.md`）は手で空白を合わせ、同じ表の行の長さがそろっていることを確かめた。commit の時の整形で差分が出たら、その結果を正とする。
- 用語の警告の一覧は流していない。orchestrator が流して見る。
- 翻訳標準・用語集に足す決まりの案（個票の対応結果「翻訳標準・用語集に足す決まりの案」）: (1)「種別」は type と訳し、kind はキー `kind` の値だけに使う。(2) 記法の作成ルールに共通の文「記法の型のため表を置きません。…本記法を重複記載しません」の訳を 1 つに決める。「型」を rulebook と訳さない。(3) 検査の意味の「照合」は check と訳す。(4)「〜の場合に限り」は主節を先に書き only when を後ろに置く形を例に足す。(5)「〜に留める」は limit ... to と訳す。
- 原文の側の論点（直していない。個票の対応結果「原文の側の論点」）: `dct-rulebook.md` が SSOT とする `dct-index` の「共通ルール」という章が、成果物カタログ（インデックス）作成ルールにない。`dmd-rulebook.md` と `dmd-index-rulebook.md` の H1 が同じ「データ移行設計 作成ルール」で、英語版も同じ H1 になる。`cpd-mermaid-rulebook.md`・`cxd-mermaid-rulebook.md`・`dct-rulebook.md`・`dmd-rulebook.md` に「日本語で書く」「日本語でよい」という言語に依る決まりがある。「本記法を重複記載しません」の指す対象が読み取れない。
- 英語版のない参照先（英語版ができた時に表示名と章名を照合し直す）: `specdojo:command-reference-deliverables`（章名 “trace”・“catalog / deliverable”）、`specdojo:mip-index-rulebook`（章名 “Migrations that do not create downstream deliverables”）、`specdojo:uis-rulebook`、`specdojo:nfr-usability-rulebook`、`specdojo:uis-sample`、`specdojo:pm-roles-sample`。
- 直さなかった判断: バッククォートの中の日本語の記入例（`run_id隔離`・`管理計画` など）は自由記述の例として訳したままにした。「審査が要る変更」の needs a review は、英語版の PJR Rulebook の訳に合わせて残した。「誤操作率」の error rate と、各作成ルールの「未決事項の引き継ぎ」の carrying over unresolved matters も残した。
- 範囲の外で気づいたこと（直していない）: 英語版の `rulebooks/dct-index-rulebook.md` の H1 は Deliverables Catalog Index Rulebook で、用語集の deliverable catalog と単複が違う。
- 一時ファイルは作っていない。日本語の原文・翻訳標準・用語集・構造の検査・`CHANGELOG.md`・設定は変えていない。`status` と `translated_from` も変えていない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script がない（Missing script））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-96MJ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-96MJ` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-96MJ` | merged    | not applicable | `76be72b0f66822beb3e90f1ea5d9b01e264c639b` | 2026-12-23T01:47:27.942Z |
| `prj-0001:PJR-96MJ` | `vscode`   | `develop`              | `exec/prj-0001-PJR-96MJ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T01:47:27.942Z |

<!-- markdownlint-enable MD013 -->
