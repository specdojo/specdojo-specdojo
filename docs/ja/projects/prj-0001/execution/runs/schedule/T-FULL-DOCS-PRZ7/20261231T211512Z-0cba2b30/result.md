---
specdojo:
  id: prj-0001:xer-t-full-docs-prz7-20261231t211512z-0cba2b30
  type: exec-result
  task_id: T-FULL-DOCS-PRZ7
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-PRZ7/20261231T211512Z-0cba2b30/plan.md
  started_at: "2026-12-31T21:15:25.719Z"
  completed_at: "2026-12-31T21:35:38.819Z"
  agent: carbon-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-catalog-planning.md
---

# Edit Result

## 1. 実施内容

- 業務受入条件（計画展開）の下書き `bac-catalog-planning` を、`cli` リポジトリに新規作成した。`specdojo:bac-template` を骨組みにし、`depends_on` の先行成果物 3 件を根拠とした。
- executor は対象ファイルを Prettier で整形し、整形規約への適合を確認した。runner が実行した適用対象の検査（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`）は passed で、変更種別に当たらない検査は `not_applicable` となった。
- 本書の受入試行は未実施で、役割分担の仮定と未決事項が残る。詳細は申し送りを参照する。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-catalog-planning.md`: 新規作成。成果物カタログの整備から、スケジュール戦略と Schedule への展開、実行状態の再構成、必要時の実行計画の引き渡しまでが業務として成立することを確認する受入条件を記述した。frontmatter の `status` は `draft`。

## 3. 申し送り

- 進め方と型の適用: 対象成果物 cli:docs/ja/product/050-business-acceptance-criteria/bac-catalog-planning.md は未作成で、人による `_CONTEXT_:` 指示および外部調査・数値選定の委任はないため、`specdojo:bac-template` を骨組みに `specdojo:bac-rulebook`・`specdojo:bac-recipe`・`specdojo:bac-sample`・`specdojo:kinuya-accounting-bac-sample` に従って下書きした。根拠は `depends_on` の 3 文書とプロジェクトコンテキスト `prj-0001:prj-overview`、関連する設計文書（`bes-index`・`sf-index`・`cdfd-schedule`・`cdsd-planning`・`cdsd-execution`・`stsd-task-execution`・`stsd-deliverable`）および `cli` リポジトリの `src/catalog/`・`src/schedule/`・`src/exec/` 実装から取り、外部提案値の選定および反映・削除した `_CONTEXT_:` はない。
- 未決事項・仮定と次のアクション: (1) 概要の確認・合意表の役割分担（`_ASSUMPTION_`）は両 BPS の主担当と AC-01・AC-02・AC-04 の確認者・承認者に基づく案であり、後続の磨き込みと人間の確定（finalize）で `PO` が確定する。(2) `SF-PLAN-01` が含む成果物ファイルの雛形作成を置く業務プロセス領域（`_UNDECIDED_`）は `bps-planning-catalog-strategy-update` の `Q-02` に従い本書の受入判定から除外しており、CDFD での配置決定（`ARC`・`BA`）後に見直す。(3) 計画系データストアの業務データ辞書とイベント事実データの schema 照合（`_TODO_`）は辞書整備時に `BA`・`ARC`・`QE` が照合し、本書の受入試行（`_TODO_`）は受入テスト設計後に実施してプロジェクト全体の代表試行と区別して判定する。
- 型の気づき 1（`specdojo:bac-template` の「1. 概要」の確認・合意表、`specdojo:bac-rulebook` の「5. 本文要件」「6.1. 概要」）: template の `_CONFIRMER_ROLE_`・`_APPROVER_ROLE_` が文書自体のレビュー・承認担当の割り当てと紛らわしく、`specdojo:pm-review-viewpoints` の `vp-ba-stakeholder-clarity`・`vp-po-decision-readiness`（「文書を確かめる・承認する役割の割り当ては本文に求めない」）と誤読を招きやすい。template と rulebook で、文書の承認割り当てではなく業務受入における当事者・業務ロールごとの確認・合意対象を書く欄であることを明記する案を提案する。
- 型の気づき 2（`specdojo:bac-template`・`specdojo:bac-rulebook` の章構成）: 成果物カタログの `done_criteria` に `[ARC]` の設計充足（`vp-arc-technical-constraints`）が含まれる場合、業務条件に物理実装を混ぜずに設計文書・実装の参照を示す定型位置が template と rulebook に定まっておらず、既存の BAC 成果物間で小節の位置が分かれている。設計・実装との対応を添える場合の任意小節の位置と書き方を rulebook または template に示す案を提案する。
- 適用外の検証: `npm run validate:schema:file --prefix &lt;repo:cli&gt;`（変更は Markdown 成果物（cli:docs/ja/product/050-business-acceptance-criteria/bac-catalog-planning.md）のみで、`*.yaml` / `*.yml` を変更していないため）
- 適用外の検証: `npx specdojo catalog validate --project prj-0001`（変更対象が cli リポジトリの docs/ja/product/ 配下であり、`docs/ja/projects/` 配下の変更を含まないため（読み取り確認では dct-business-acceptance-criteria.yaml は OK））
- 適用外の検証: `npm run validate:history-links`（`pjr-*.md`（`pjr-index.md` を除く）や既存の `plan.md` / `result.md` などの履歴蓄積ファイルを変更していないため）
- 適用外の検証: `npx specdojo catalog build --project prj-0001`（成果物カタログ（`dct-*.yaml`）を変更していないため）
- 適用外の検証: `npx specdojo register build --project prj-0001`（登録簿（`pjr-index.md`）を変更していないため）
- 適用外の検証: `npx specdojo exec refresh --project prj-0001`（Schedule（`sch-*.yaml`）を変更していないため）

## 4. 進め方と型の適用

対象成果物は未作成で、人による `_CONTEXT_:` 指示も、外部調査や数値選定の委任もなかった。そのため `specdojo:bac-template` を骨組みにし、`specdojo:bac-rulebook`、`specdojo:bac-recipe`、`specdojo:bac-sample`、`specdojo:kinuya-accounting-bac-sample` に従って下書きした。根拠は `depends_on` の 3 文書（`bps-planning-catalog-strategy-update`、`bps-planning-schedule-event-update`、`prj-0001:prj-success-criteria-and-acceptance-criteria`）、プロジェクトコンテキスト `prj-0001:prj-overview`、関連する設計文書（`bes-index`、`sf-index`、`cdfd-schedule`、`cdsd-planning`、`cdsd-execution`、`stsd-task-execution`、`stsd-deliverable`）、`cli` リポジトリの `src/catalog/`、`src/schedule/`、`src/exec/` の実装から取った。外部の提案値の選定はなく、本文へ反映して削除した `_CONTEXT_:` もない。役割分担は `_ASSUMPTION_` として置き、未決事項は `_UNDECIDED_` と `_TODO_` で扱っている。
