---
specdojo:
  id: prj-0001:xer-t-full-docs-tmnb-20270101t032258z-904674ff
  type: exec-result
  task_id: T-FULL-DOCS-TMNB
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-TMNB/20270101T032258Z-904674ff/plan.md
  started_at: "2027-01-01T03:23:12.085Z"
  completed_at: "2027-01-01T03:33:20.496Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/cdsd-planning.md
---

# Edit Result

## 1. 実施内容

- `cdsd-planning.md` の grade 指摘を直した。F012 は一部のみ解消し、残りは判断が要る指摘として申し送る。ほかの 16 件は解消した。
- 確認は資料と実装の読み取りと Prettier の整形で行った。文書の表に載せた検証コマンドは実行していない。frontmatter の `status` は `draft` のまま。
- runner の検査のうち、適用された `lint:md:changed`・`lint:fm:changed`・`lint:mermaid`・`lint:d2`・`validate:schema` は passed だった。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-planning.md`: 業務データ辞書が未作成とする `_TODO_` 行を削除し、辞書と照合して名称・粒度を直した。運用構成の粒度をプロジェクト毎・リポジトリ毎・設定ファイル毎に分けた。概要に対象者、利用場面、放置時の影響、適用の確認基準、対象と対象外の根拠を加えた。対応プロセスを `cdfd-overview` の領域名と ID にそろえ、「関連仕様と検証」を 3 節に分けた。確認担当の列、構成の形式変更の波及先、終わっていないタスクの判定根拠を加えた。

## 3. 申し送り

- 判断が要る指摘 F012: 成果物カタログ・Schedule 戦略・Schedule・マイルストーンの更新内容を確認する担当 Role code は、`cdfd-schedule`・`cdfd-uc-schedule` に定めがない。本書の「確認事項と変更影響」に `_UNDECIDED_` として残した。担当を決めたら「正本区分と更新責務」の確認担当の列に反映する。
- 参照範囲について: 指摘を照合するため、plan の宣言に加えて `cdfd-overview`・`cdfd-schedule`・`cdfd-register`・`cdfd-project-config`・`ccd-project-planning`、設定・コマンドのリファレンスとガイド、`cli:src/schedule/schedule.ts` を読み取り専用で参照した。
- 本タスクの範囲外: `ccd-project-planning` は 5 辞書を「未作成」としたままだが、すべて作成済み。`bdd-operations-config` の冒頭コメントも `bdd-project-config` を未作成としている。次の保守で直して照合する。
- 本タスクの範囲外: スケジュール戦略の識別単位が、`ccd-project-planning` では project と `track` の組、`bdd-schedule-strategy` の `key_fields` では `id` になっている。どちらを正とするか確認が要る。
- 型の気づき: なし
- 適用外の検証: `specdojo catalog validate`（`docs/ja/projects/` 配下の成果物を変更していないため）

## 4. 進め方と型の適用

指摘は資料と実装に照らして直した。 - F001・F006・F017: 6 つの業務データ辞書はすべて作成済みと確認し、「5 単位が未作成」の `_TODO_` 行を削除して、辞書と照合して名称・粒度を直した。 - F003・F010: 運用構成の粒度を、プロジェクト毎（人のメンバー・ロール）、リポジトリ毎（agent の名簿）、設定ファイル毎（実行の既定値）に分けた。プロジェクト構成の粒度も辞書に合わせた。主な内容の「組織」は、`bdd-operations-config` と `cdfd-overview` の稼働構成に該当がないため外した。 - F002・F004・F005・F013: 概要に対象者、利用場面、放置時の影響、適用の確認基準、対象と対象外の根拠を加えた。 - F007・F015: 対応プロセスを `cdfd-overview` の領域名と ID にそろえ、カタログの更新（`P-03`・`P-13`）と参照（`P-04` など）を分けた。 - F009・F014・F016: 「関連仕様と検証」を、参照対応、検証と不整合時の対応、本書に固有の照合の 3 節にした。 - F008: プロジェクト構成・運用構成の形式を変える場合の波及先を加えた。 - F011: 終わっていないタスクは `exec status` の状態が `done`・`cancelled` 以外のもの、と判定の根拠を示した。 - F012: 確認担当の列を加えた。根拠のあるプロジェクト構成・運用構成（ARC）と登録項目個票（type 別の審査・承認者）だけを埋め、残り 3 単位は「定めなし」とした。理由は、担当 Role code の定めがなく、決めるには判断が要るためである。次のアクションは担当を決めて確認担当の列に反映することである。
