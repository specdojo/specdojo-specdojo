---
specdojo:
  id: prj-0001:xer-t-full-docs-xgtz-20270101t012752z-95e403ac
  type: exec-result
  task_id: T-FULL-DOCS-XGTZ
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-XGTZ/20270101T012752Z-95e403ac/plan.md
  started_at: "2027-01-01T01:28:11.465Z"
  completed_at: "2027-01-01T01:33:08.249Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/cdt-deliverable-kind.md
---

# Edit Result

## 1. 実施内容

- 分類一覧（成果物の種別）`cli:docs/ja/product/010-business-specs/020-data-model/cdt-deliverable-kind.md` を `status: draft` で新規に下書きした。`work`・`control`・`generated` の業務上の意味と選定条件、判断境界、関連仕様との関係を記述した。
- 整形と markdownlint は executor の実行で通った。親 runner の検証も、適用された検査はすべて passed だった。変更種別に該当しない検査は `not_applicable` だった。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/cdt-deliverable-kind.md`: 新規の下書き。成果物定義の `kind` が取る `work`・`control`・`generated` の分類について、業務目的、業務上の意味と選定条件、判断境界、関連仕様との関係（検査、計画への展開、採点、変更影響を含む）を記述した。

## 3. 申し送り

- 進め方と型の適用: `cdt-rulebook` の章構成と `cdt-template` の「正本参照あり」の方式を使った。recipe は rulebook が `not-needed` と宣言している。`cdt-sample` は形式の参考にとどめ、値は転記していない。人が記入した `_CONTEXT_` は無く、外部調査と提案値の選定もしていない。
- 進め方と型の適用（根拠）: 許容値は `cli:docs/specdojo/schemas/v1/dct.schema.yaml` の `DeliverableItem.kind`、意味と境界は `bdd-deliverables-catalog`、`dct-rulebook` の `kind` の節、用語 `tm-deliverable-kind`、prj-0001 の各 `dct-*.yaml` の登録例から取った。展開と採点の扱いは `cli:src/schedule/build.ts` と `cli:src/grade/targets.ts` で確かめた。
- 実装との乖離（未承認）: `dct-rulebook` と `bdd-deliverables-catalog` は `control`・`generated` を作業計画へ展開しないとするが、戦略の `scope.include_kinds` は両方を指定でき、`schedule build` は指定どおり対象にする。成果物には意図された仕様を保ったうえで現状も書いた。schema または検証で `work` に限るかどうかは ARC の判断が要る（`_UNDECIDED_`）。
- カタログの修正候補: `dct-data-model-cdt.yaml` の `cdt-deliverable-kind` の `evidence_refs` は `cli:src/catalog/catalog.ts` を型定義の根拠としているが、型 `DctKind` の定義は `cli:src/shared/catalog-render.ts` にある。参照先の追加か差し替えを検討する。
- 型の気づき: なし

## 4. 進め方と型の適用

`cdt-rulebook` の章構成と `cdt-template` の「正本参照あり」の方式に沿って下書きした。`cdt-sample` は形式の参考にとどめ、値は転記していない。許容値は schema、意味と境界は業務データ辞書・rulebook・用語・既存カタログの登録例から取り、展開と採点の扱いは実装で確かめた。人が記入した `_CONTEXT_` は無く、外部調査と提案値の選定はしていない。未決事項と実装との乖離は、申し送りの executor の記載のとおり。
