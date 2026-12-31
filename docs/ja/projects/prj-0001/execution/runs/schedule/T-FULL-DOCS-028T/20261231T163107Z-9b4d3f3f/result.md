---
specdojo:
  id: prj-0001:xer-t-full-docs-028t-20261231t163107z-9b4d3f3f
  type: exec-result
  task_id: T-FULL-DOCS-028T
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-028T/20261231T163107Z-9b4d3f3f/plan.md
  started_at: "2026-12-31T16:31:48.887Z"
  completed_at: "2026-12-31T16:36:41.009Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/bdd-operations-config.yaml
---

# Edit Result

## 1. 実施内容

- 業務データ辞書（運用・構成定義）の下書きを、製品リポジトリ `cli` に `status: draft` で新規作成した。
- 運用・構成定義のエンティティと属性を `specdojo:bdd-rulebook` に沿って記述した。正本の schema は `schema_ref` で参照し、業務上の意味と実装の読込・検査規則だけを注釈した。
- executor のスキーマ検証（対象ファイル）は成功し、prettier の整形も適用した。runner の検査では `lint:md:changed`、`lint:fm:changed`、`validate:schema` が成功し、ほかの検査は変更の種類により非適用だった。
- 共通実行設定の識別を置き場のパスとする点は `_ASSUMPTION_` として未決で、ARC が扱いを確認する。
- schema の説明や定義と実装の食い違い、型の気づきは申し送りに記録した。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-operations-config.yaml`: 運用・構成定義のエンティティ・属性を定義する業務データ辞書を新規に下書きした（`status: draft`）。正本の schema を `schema_ref` で参照し、業務上の意味と実装の読込・検査規則を注釈した。共通実行設定は、置き場のパス（`file_path`）を `key_fields` にする `_ASSUMPTION_` を置いている。

## 3. 申し送り

- `_ASSUMPTION_`: 共通実行設定には識別項目が無いため、置き場のパス（辞書上の項目 `file_path`）を `key_fields` にした。schema の項目ではないので、ARC が扱いを確認する。
- 型の気づき 1: `specdojo:bdd-rulebook` の「entities の構成」と「業務要件と参照整合の手動照合」。参照型の `key_fields` は正本の実在項目が必要だが、設定ファイルのように識別項目が無い単一の対象や、連想配列のキー（`providers`・`routing`）で識別する対象を書けず困った。直し方の案: 置き場や連想配列のキーを識別に使う場合の書き方を rulebook に追加する。
- 型の気づき 2: `specdojo:bdd-rulebook` の「fields の構成」。`physical_name` は `lower_snake_case` だけなので、`run.register_execution` のような入れ子の位置を項目で示せず、説明に書いた。直し方の案: field に任意の位置指定（ポインタ）の項目を足すか、説明で示す書き方を明記する。
- 実装との食い違い: `agent-members.schema.yaml` の `effort` は対応する実行基盤へ渡すと説明するが、`cli:src/exec/agent-config.ts` の `buildCommandVariables` はメンバーの `effort` を雛形の変数に展開しない（`{effort}` は `command_params` から解決する）。辞書には現在の動作を注記した。意図した仕様かを ARC / DEV が確認する。
- 実装との食い違い: `exec-defaults.schema.yaml` は `on_critical.action` に `block` を許すが、`agent-config.ts` の型 `RateLimitPolicy` は `try_next` だけである。また同 schema の説明は provider の対応先を `pm-members[].provider` と書いており、名簿を分けた後の `agent-members.yaml` と合わない。DEV が確認する。
- QE 向け: `exec-defaults.yaml` は読込時に schema の全体検査をせず、個別の項目だけを検査する（`loadExecDefaultsConfig`）。読込時の schema 検査を足すかは ARC が判断する。
- カタログの `evidence_refs` の `purpose` は `agent-config.ts` が `pm-members.yaml` を読むとしているが、名簿の読込は `cli:src/shared/specdojo-members.ts` にある。`dct-data-model-bdd.yaml` の根拠の追加・修正を検討する。
- `ccd-project-planning` の「参照業務データ辞書」は本辞書を `prj-0001:bdd-operations-config`（未作成）としている。実際の ID は `bdd-operations-config` なので、後続で参照を直し、担当ロールのキー（project の識別子と Role code）を照合する。
- 適用外の検証: `specdojo catalog validate`（変更は製品リポジトリ `cli` の成果物だけで、`docs/ja/projects/` 配下を変えていない）

## 4. 進め方と型の適用

任された範囲は運用・構成定義のエンティティと属性。参照した型と文脈は、bdd の rulebook・sample・template、`prj-overview`、`ccd-project-planning`、用語集、exec-defaults・agent-members・pm-members・pm-roles の schema、実装の `cli:src/exec/agent-config.ts`、`cli:src/shared/specdojo-members.ts`、`cli:src/shared/project-roles.ts`。外部調査と提案値の選定は行っていないため、出典と選定理由を記す提案値はない。`_CONTEXT_` の指示はなく、本文へ反映した元の指示もない。未決事項は、共通実行設定の識別を置き場のパスとした点（`_ASSUMPTION_`、ARC が確認）。
