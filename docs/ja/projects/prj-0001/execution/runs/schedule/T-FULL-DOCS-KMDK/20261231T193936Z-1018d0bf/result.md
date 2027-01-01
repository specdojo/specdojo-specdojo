---
specdojo:
  id: prj-0001:xer-t-full-docs-kmdk-20261231t193936z-1018d0bf
  type: exec-result
  task_id: T-FULL-DOCS-KMDK
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-KMDK/20261231T193936Z-1018d0bf/plan.md
  started_at: "2026-12-31T19:39:52.059Z"
  completed_at: "2027-01-01T02:47:17.823Z"
  agent: carbon-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/060-non-functional-requirements/nfr-performance.md
---

# Edit Result

## 1. 実施内容

- 性能要件 `nfr-performance.md` を `status: draft` で新規に下書きした。CLI・検査・生成・文書サイト・`specdojo exec` の実行について、応答時間・完了時間・処理量・資源の使用量を定め、要件 ID は `nfr-perf-001`〜`012` とした。
- 数値の多くは過去の実測に基づく提案値で、`PO` の承認待ちである。実測の条件はそろっていないため、`_ASSUMPTION_` の値は承認されるまで合否に使わない。
- executor の `prettier` と `markdownlint` は通過した。親の検証では、適用された検査（Markdown、frontmatter、Mermaid、D2、スキーマ）がすべて通過した。

## 2. 変更ファイル

- `cli:docs/ja/product/060-non-functional-requirements/nfr-performance.md`: 性能要件の下書きを新規に作成した。frontmatter は `id: nfr-performance`、`status: draft` とし、`part_of` に `nfr-index`、`based_on` に `nfr-index` と `prj-0001:prj-comparison-of-alternatives` を指定した。本文には対象と目的、遅延による業務影響、性能要件（`nfr-perf-001`〜`012`）、未決事項を記述した。

## 3. 申し送り

- 進め方と型の適用: 人が記入した `_CONTEXT_` は無く、外部調査の委任も無い。rulebook `specdojo:nfr-performance-rulebook`、recipe `specdojo:nfr-recipe`、template と sample の章構成に従った。依存の nfr-index と prj-comparison-of-alternatives、プロジェクト文脈の prj-overview を参照した。外部の情報は使っていない。反映した元の指示は無し。
- 提案値の出どころ: 起動と hook は PJR-4EFH、記帳は PJR-8AT2、ダッシュボードと作業場所は PJR-BEQ8 と PJR-V8PV、文書サイトは PJR-2SRR・PJR-5RAY・PJR-BNAV。実測の条件はそろっていないため、`_ASSUMPTION_` の値は PO が承認するまで合否に使わない。親の検証の 10 分は `cli:src/exec/parent-validation.ts` の固定の上限。データ量（Markdown 約 6,000 件、個票 約 2,300 件）は 2027-01-01 に worktree のファイル数を数えた値。
- 未決事項（本文の「未決事項」）: 提案値の承認（PO）、P99 とメモリの基準（PO・ARC）、小規模な環境の最低の資源（PO・ARC）、VS Code 拡張の性能を要件にするか（PO）、性能の試験の自動化の手段と置き場（QE）。次の行動は、基準の計測環境で 1 回測り、提案値を見直して承認すること。
- 対象外のため変えていない文書: nfr-index の分冊一覧は性能が「未作成」のままで、カテゴリ一覧・導線も未更新。nfr-index は契約一覧とテスト方針を未作成としているが、cbt-contracts と cbt-policy はすでにある。cbt-contracts には性能の行が無く、cbt-policy の性能は `_TODO_` のまま。sac-performance は未作成。
- 型の気づき: specdojo:nfr-performance-rulebook の「位置づけ」の表は `opd-*` を必須とするが、常駐しないツールには性能の運用監視の対象がほぼ無い。直し方の案は、運用監視を「監視する場合は必須」にする。
- 型の気づき: specdojo:nfr-performance-rulebook と specdojo:nfr-performance-template の負荷条件は、同時操作数・RPS と時間帯を前提にしている。CLI では時間帯が意味を持たず、データ量（文書の件数）が負荷を決める。直し方の案は、時間帯と RPS は該当する場合だけ書くと注記する。
- 型の気づき: specdojo:nfr-recipe の frontmatter の `rulebook` と `sample` は信頼性（nfr-reliability）を指すが、8 分冊で共通の recipe である。直し方の案は、共通の recipe として扱える指定に改める。
- 適用外の検証: `npx specdojo catalog validate`（docs/ja/projects/ 配下の成果物を変更していない）
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T02:43:52.154Z に再開

## 4. 進め方と型の適用

`draft` で進めた。人が記入した `_CONTEXT_` と外部調査の委任は無く、本文へ反映した元の指示も無い。外部の情報は使っていない。構成は rulebook `specdojo:nfr-performance-rulebook`、recipe `specdojo:nfr-recipe`、template と sample の章構成に従い、依存の `nfr-index` と `prj-comparison-of-alternatives`、プロジェクト文脈の `prj-overview` を参照した。提案値の出どころは、起動と hook が PJR-4EFH、記帳が PJR-8AT2、ダッシュボードと作業場所が PJR-BEQ8 と PJR-V8PV、文書サイトが PJR-2SRR・PJR-5RAY・PJR-BNAV である。親の検証の 10 分は `cli:src/exec/parent-validation.ts` の固定の上限による。データ量（Markdown 約 6,000 件、個票 約 2,300 件）は 2027-01-01 に worktree のファイル数を数えた値である。未決事項は、提案値の承認（`PO`）、P99 とメモリの基準（`PO`・`ARC`）、小規模な環境の最低の資源（`PO`・`ARC`）、VS Code 拡張の性能を要件にするか（`PO`）、性能試験の自動化の手段と置き場（`QE`）である。
