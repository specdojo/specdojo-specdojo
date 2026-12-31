---
specdojo:
  id: prj-0001:xer-t-full-docs-t19e-20261231t171826z-070dd694
  type: exec-result
  task_id: T-FULL-DOCS-T19E
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-T19E/20261231T171826Z-070dd694/plan.md
  started_at: "2026-12-31T17:18:44.466Z"
  completed_at: "2026-12-31T17:23:23.914Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/bdd-schedule-track.yaml
---

# Edit Result

## 1. 実施内容

- 業務データ辞書（スケジュールトラック）`bdd-schedule-track.yaml` を、`status: draft` の下書きとして新規に作成した。
- エンティティは、計画トラック、プロジェクトマイルストーン計画、計画タスク、マイルストーンの4つとした。構造と型は `schema_ref` で schema を参照し、業務上の意味だけを注釈した。
- 実行状態、CPM、戦略、`sch-defaults.yaml` は対象外とし、本文で正本の分担を示した。
- executor が実行した対象ファイルのスキーマ検証と Prettier の確認は成功した。runner が適用した `lint:md:changed`、`lint:fm:changed`、`validate:schema` も成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-schedule-track.yaml`: 計画トラック、プロジェクトマイルストーン計画、計画タスク、マイルストーンの4エンティティを定義する業務データ辞書を、新規の下書きとして作成した。型と制約は schema を参照して再掲せず、業務上の意味を注釈した。

## 3. 申し送り

- 進め方と型の適用: draft。型は bdd-rulebook、template、sample を使い、recipe は rulebook の指定が `not-needed`。根拠は `cli:docs/specdojo/schemas/v1/` の sch-track / sch-milestones / sch-common、`cli:src/schedule/build.ts`、`cli:src/schedule/schedule.ts`、`cli:src/shared/schedule-index.ts`、`cli:src/shared/schedule-task-id.ts`、`cli:src/exec/schedule/schedule.ts`、ccd-project-planning、cdsd-planning、bdd-exec-state、gl-planning。外部調査と新たな提案値はない。本文に反映した `_CONTEXT_` の指示はない。
- 手動照合: `key_fields` と注釈した項目は参照先 schema に実在する。`status` の値は schema の enum と一致する。`glossary_term_id` と `related_terms` は gl-planning と gl-common の用語 ID を使った。`type` と `constraints` は再掲していない。
- 型の気づき: なし
- 未決（ARC が判断）: schema の Task にある `agent_mode` と、track の `notes`・`milestones` を消費する経路は、今回読んだ範囲では `agent_mode` の読み取りが確認できなかった。track の `milestones` と手で足した項目は、戦略からの作り直しで残らない。使うかどうか、schema に残すかを確認する。このため `agent_mode` は注釈していない。
- 実装の気づき（ARC / DEV が判断）: `cli:src/shared/schedule-index.ts` は、マイルストーン ID の重複を検出せず後の定義で上書きする。また `id` を導出できないタスクをエラーなしで読み飛ばす。辞書には現在の動作として記した。ccd-project-planning が求める project 内一意との扱いを決め、必要なら登録簿に起票する。
- カタログの気づき（BA / ARC が判断）: bdd-schedule-track の `evidence_refs` は `cli:src/schedule/schedule.ts` の用途を読込・ID 導出・依存解決としている。実際には、この file は CLI と生成結果の書き出しを担う。読込は `cli:src/shared/schedule-index.ts`、ID の割当ては `cli:src/shared/schedule-task-id.ts` にあるため、参照の追加を検討する。
- ccd-project-planning の「参照業務データ辞書」と「未解決事項」は、この辞書を未作成としている。後続の作業で、主キー（`project_id` と `track`、計画要素の `id`）を照合して更新する。本タスクでは編集していない。

## 4. 進め方と型の適用

進め方は draft。型は bdd-rulebook、template、sample を使った。recipe は rulebook の指定が `not-needed` である。根拠は、`cli:docs/specdojo/schemas/v1/` の sch-track、sch-milestones、sch-common の各 schema と、`cli:src/schedule/build.ts`、`cli:src/schedule/schedule.ts`、`cli:src/shared/schedule-index.ts`、`cli:src/shared/schedule-task-id.ts`、`cli:src/exec/schedule/schedule.ts`、ccd-project-planning、cdsd-planning、bdd-exec-state、gl-planning である。外部調査はなく、新たな提案値もない。本文に反映した `_CONTEXT_` の指示はない。未決事項は、schema の Task にある `agent_mode` の扱いなどで、詳細は申し送りに示す。
