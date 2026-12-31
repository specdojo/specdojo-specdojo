---
specdojo:
  id: prj-0001:xer-t-full-docs-d55y-20261231t174851z-7be63f12
  type: exec-result
  task_id: T-FULL-DOCS-D55Y
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-D55Y/20261231T174851Z-7be63f12/plan.md
  started_at: "2026-12-31T17:49:06.114Z"
  completed_at: "2026-12-31T23:48:22.925Z"
  agent: sol-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/060-non-functional-requirements/nfr-availability.md
---

# Edit Result

## 1. 実施内容

- 新規作成した可用性要件の下書きに、稼働率・RTO・RPO、復旧設計上の制約、測定方法を記載しました。根拠が不足する目標値や構成は未決事項とし、判断役割と次の行動を示しています。

## 2. 変更ファイル

- `cli:docs/ja/product/060-non-functional-requirements/nfr-availability.md`: 可用性要件を新規作成し、稼働率・RTO・RPO、復旧設計の制約、測定方法、未決事項と判断役割を記載しました。

## 3. 申し送り

- 進め方と型の適用: 指定の rulebook・recipe・sample・template、共通規約、`nfr-index`、`prj-0001:prj-comparison-of-alternatives`、`prj-0001:prj-overview`、カタログの該当項目を参照した。テンプレートの6章構成で新規作成し、`status` は draft とした。外部調査・数値の選定は行っていない。対象に元の `_CONTEXT_` 指示はなかった。
- 未決事項: 対象時間帯・月間稼働率の適用可否・RTO・区分別 RPO・外部 SLA・冗長化とバックアップ構成は根拠が不足している。本文6章に判断役割・判断時機・次の行動を記載した。4章の測定定義は `_ASSUMPTION_` とし、実測可能性の確認後に確定する。
- 関連文書への申し送り: `nfr-index` の3章は可用性を「未作成」、5章は可用性を含む7カテゴリの導線を「（なし）」としている。今回作成した `nfr-availability` と整合するよう、分冊状態と検証・運用の導線を別途更新する必要がある。対象外のため同書は変更していない。
- 後続作業: `sac-availability` は未作成。`cbt-contracts` の「サービスの品質」の行、`opd-monitoring`、`opd-incident-response`、`opr-incident-response` へ本書の要件 ID と確定した測定定義を接続する。既存文書が今回の要件を検証済みとは扱っていない。result は pipeline 指示に従って編集せず、記録は reporter に委ねる。
- 型の気づき: `specdojo:nfr-availability-rulebook` の6.2〜6.4と `specdojo:nfr-availability-template` の2〜4章は対象時間帯と月間稼働率を前提とする一方、対象は都度起動するツール群で分母が未定義である。都度起動型における対象時間の定義例、月間稼働率の適用可否・代替指標の判断方法を追加する案を申し送る。型自体は変更していない。
- 適用外の検証: `npm run validate:schema:file --prefix &lt;repo:cli&gt;`（変更した成果物は Markdown のみで、YAML ファイルの変更がない。）
- 適用外の検証: `npx specdojo catalog validate --project prj-0001`（executor の変更は cli の product 文書のみで、プロジェクト文書・カタログの変更がない。）
- 適用外の検証: `npm run validate:history-links --prefix &lt;repo:cli&gt;`（executor は履歴ファイル・plan・result を変更していない。）

## 4. 進め方と型の適用

指定の rulebook・recipe・sample・template と共通規約、依存文書、プロジェクト概要、カタログ項目を参照し、テンプレートの6章構成で下書きしました。外部調査や数値の選定は行っていません。
