---
specdojo:
  id: prj-0001:xer-t-full-docs-x9ee-20261231t212053z-92e10f29
  type: exec-result
  task_id: T-FULL-DOCS-X9EE
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-X9EE/20261231T212053Z-92e10f29/plan.md
  started_at: "2026-12-31T21:21:09.669Z"
  completed_at: "2026-12-31T21:41:35.763Z"
  agent: carbon-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/080-test-specs/070-traceability/trc-requirements-to-specs.md
---

# Edit Result

## 1. 実施内容

- `specdojo:trc-requirements-to-specs-rulebook` と `specdojo trace specs` の出力構造に沿って、要求→仕様トレーサビリティ `trc-requirements-to-specs.md` の下書きを新規作成した。
- 作成済みの業務受入条件 3 文書（計 24 項目）と仕様 6 文書を対象に、対応漏れと、本文記述と型付き参照（`relations.satisfies`・`@req:`）の食い違いを整理した。executor の報告では、型付き参照と生成の設定が未整備のため、全 24 項目を未着手、全 6 仕様を未対応として記録している。
- executor は Prettier による整形と適合確認、`active-content` 検査（1 ファイル、警告 0 件）の通過を報告した。runner が実行した適用対象の検査もすべて passed であった。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/070-traceability/trc-requirements-to-specs.md`: 要求（業務受入条件 3 文書・計 24 項目）と仕様（機能・UI 仕様 6 文書）の対応を示すトレーサビリティの下書きを新規追加した。対応のない要求・仕様と、本文記述と型付き参照の食い違いを整理し、frontmatter は `status` を `draft`、`based_on` を空配列とした。

## 3. 申し送り

- 進め方と型の適用: `approach: draft` に従い、`specdojo:trc-requirements-to-specs-rulebook`・`specdojo:trc-requirements-to-specs-sample`・`prj-0001:prj-overview`・`prj-0001:dct-test-specs`・`cli` の既存成果物と `src/trace/` の実装を参照して下書きを作成した。`recipe` と `template` は rulebook で `not-needed` と宣言された非適用であり、併せて適用する rulebook はない。対象ファイルは未作成であったため `_CONTEXT_:` 指示の反映・削除は該当なし（0 件）。外部調査による技術・設定値の提案は任された範囲になく実施していない。
- 仮置き前提（`_ASSUMPTION_`）と未決事項（`_UNDECIDED_`）: (1) 要求の母集団は `cli`（`9466e219`）で作成済みの `bac-derived-content`・`bac-task-completion`・`bac-task-execution`（計 24 項目）、仕様の抽出範囲は `040-user-interface-model/` と `050-system-functions/` の作成済み Markdown 仕様 6 文書を仮置きした（`QE`・`BA` が確定し、未作成の `bac-*` 8 件と `clis-index`・`bds-index` は作成後に追加する）。(2) `PJR-2GD6` により個別 `sf-&lt;term&gt;` を作らない機能領域で `relations.satisfies` と `@req:` を `sf-index` の機能一覧行に置くか `bps-*`・`clis-*` にも広げるかは `BA`・`ARC` が決め、既存の `sf-task-execution`・`sf-index`・`clis-exec-commands` 等へ型付き参照を追記する。(3) `specdojo trace specs` の生成設定 YAML（例: `trc-requirements-to-specs.yaml`）の配置先と、`prj-0001:dct-test-specs` の `trc-requirements-to-specs`（現状 `kind: work` かつ `depends_on` 未指定のため、`specdojo catalog validate` の `depends_on` 推移閉包制約に抵触しないよう frontmatter の `based_on` を空配列 `[]` に据え置いた）を `kind: generated` へ変更するか（または推奨配置 `controls/generated/traceability/` へ移すか）は `QE`・`PM` が判断する（`PJR-9195` 残課題とも関連）。
- 型の気づき 1: `specdojo:trc-requirements-to-specs-rulebook` の frontmatter（`deliverable_type: project`）および「3. ファイル命名・ID規則」と `specdojo:document-metadata-standard`「2. 共通原則」の整合。rulebook「3. ファイル命名・ID規則」は `out` をプロダクト仕様の置き場に変える運用を認めているが、`deliverable_type: project` が固定されており `specdojo trace specs`（`src/trace/specs-render.ts`）も常に `type: project` を出力するため、プロダクト配下に置いた文書でも `type: project` が必須となり、`specdojo:document-metadata-standard` の「`project` をプロダクト仕様の受け皿にしない」原則と緊張する。直し方の案: 配置先をプロジェクト配下（`controls/generated/traceability/`、`kind: generated`）に統一してプロダクト配置の案内を外すか、プロダクト配下での管理ビュー配置を `specdojo:document-metadata-standard` に例外として明記する。
- 型の気づき 2: `specdojo:trc-requirements-to-specs-rulebook`「3. ファイル命名・ID規則」「4. 推奨 Frontmatter 項目」「5.1. 生成の手段」の補足不足。(a) `specdojo:trc-requirements-to-specs-sample` は `ifx-msg-stock` を Markdown 仕様として例示しているが、SpecDojo の `ifx-*`・`bdd-*` 等の独立 YAML 成果物は `specdojo trace specs`（`*.md` のみ走査）の抽出対象外であることが rulebook「5.1. 生成の手段」に明記されていない。(b) カタログで `kind: work` かつ `depends_on` 未指定のまま運用すると、`based_on` に自動出力される要求・仕様 ID が `specdojo catalog validate` の推移閉包検査でエラーになる注意書きがない。直し方の案: rulebook「5.1. 生成の手段」に抽出対象が frontmatter に `specdojo.id` を持つ `*.md` に限られる旨を追記し、「3. ファイル命名・ID規則」にカタログ掲載時は `based_on` の閉包検査と衝突しないよう `kind: generated` とする（`kind: work` にしない）旨を明記する。
- 適用外の検証: `npx specdojo catalog validate --project prj-0001`（変更対象が cli リポジトリ配下のみであり、docs/ja/projects/prj-0001/ 配下の変更がないため）
- 適用外の検証: `npm run validate:schema:file --prefix &lt;repo:cli&gt;`（YAML ファイル（`*.yaml` / `*.yml`）の変更がないため）
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイル（`pjr-*.md` または既存の plan.md / result.md）の変更がないため）
- 適用外の検証: `npx specdojo catalog build --project prj-0001`（`dct-*.yaml` の変更がないため）
- 適用外の検証: `npx specdojo register build --project prj-0001`（pjr-index.md の変更がないため）
- 適用外の検証: `npx specdojo exec refresh --project prj-0001`（`sch-*.yaml` の変更がないため）

## 4. 進め方と型の適用

`approach: draft` に従い、rulebook と sample、`prj-0001:prj-overview`、`prj-0001:dct-test-specs`、`cli` の既存成果物と `src/trace/` の実装を参照して下書きを作成した。recipe と template は非適用（`not-needed`）で、併せて適用する rulebook はない。対象ファイルは未作成だったため、反映・削除する `_CONTEXT_:` 指示はなかった（0 件）。外部調査による技術・設定値の提案は、任された範囲になく実施していない。要求の母集団と仕様の抽出範囲は仮置き（`_ASSUMPTION_`）であり、型付き参照の置き場所、生成設定の配置先、カタログの `kind` などは未決事項として、判断者とともに申し送りに記録した。型の気づきは 2 件あり、同じく申し送りに記録した。
