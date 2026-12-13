---
specdojo:
  id: prj-0001:xer-t-kata-contract-testing-6d7f-20261213t145605z-a14091f8
  type: exec-result
  task_id: T-KATA-CONTRACT-TESTING-6D7F
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-KATA-CONTRACT-TESTING-6D7F/20261213T145605Z-a14091f8/plan.md
  started_at: "2026-12-13T14:56:38.977Z"
  completed_at: "2026-12-13T14:59:15.342Z"
  agent: opus-executor
  execution: agent
  approach: template-maintenance
  targets:
    - cli:docs/ja/specdojo/samples/cbt-smoke-sample.md
    - cli:docs/ja/specdojo/templates/cbt-smoke-template.md
---

# Edit Result

## 1. 実施内容

- rulebook の本文要件と sample に沿い、`cli:docs/ja/specdojo/templates/cbt-smoke-template.md` を新規作成しました。
- 作成した template は 5 章構成とし、道筋の表には 5 列を定義しました。また、`frontmatter_template` に `type: test`、`rulebook`、`based_on` を含めています。
- PJR-76N9 の規定に従い、役割の割り当てと承認に関する記入欄は含めていません。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/templates/cbt-smoke-template.md`: `cbt-smoke-template.md` を新規作成しました。5 章の構成、道筋の表（5 列）、および `frontmatter_template` に `type: test`、`rulebook`、`based_on` を設定しています。

## 3. 申し送り

- 適用外の検証: `npm run validate:history-links`（変更したのは cli の template だけで、plan・result・個票は変更していない）

## 4. 進め方と型の適用

rulebook と sample に基づき、`docs/ja/specdojo/templates/cbt-smoke-template.md` を新規作成しました。骨組みの構築に注力し、説明文や sample の具体的な値は含めず、プレースホルダとして配置しています。
