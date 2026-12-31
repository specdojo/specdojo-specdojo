---
specdojo:
  id: prj-0001:xer-t-full-docs-opd-index-070-20261231t192545z-a3ee726b
  type: exec-result
  task_id: T-FULL-DOCS-opd-index-070
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-opd-index-070/20261231T192545Z-a3ee726b/plan.md
  started_at: "2026-12-31T19:25:59.250Z"
  completed_at: "2026-12-31T19:38:18.206Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/090-operations/opd-index.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/090-operations/opd-index.md` を採点の指摘に沿って修正し、Prettier で整形した。`status` は `draft` のままである。
- 数値目標・担当・期限などの未決の値は作らず、追加した案は `_ASSUMPTION_` として示した。
- F002、F003、F015 は反映した。F004、F007、F016 は案として反映し、`PO` の確認が必要である。
- F001、F005、F006、F008、F010、F011、F017 は一部だけ反映した。F009、F012、F013、F014 は判断が要る指摘として申し送る。
- 親 runner の検査は、`cli` の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` が passed。変更の種類に該当しない検査は `not_applicable`。

## 2. 変更ファイル

- `cli:docs/ja/product/090-operations/opd-index.md`: 未決事項を順序と決定の条件で分解し、運用開始条件の案を加えた。対象外の一部（移行期の一時体制）、外部依存の候補、目標未達の記録先の案、変更前の影響確認先、バックアップ対象と復元成功条件の案、問い合わせ者と障害への引継ぎの案を追記した。関連文書の状態を実在に合わせ、`opd-monitoring`、`opd-incident-response`、`opr-index` をリンクにして「作成済」とした。`opd-access-management` は「未作成」のままである。

## 3. 申し送り

- `opd-monitoring`、`opd-incident-response`、`opr-index` は、存在と `id` を確かめるために frontmatter と見出し付近だけが読まれた。executor は本文の内容との整合を確かめていない。
- 反映した指摘: F002、F003、F015。F015 と F003 の「未作成」という前提は現状と合わないため、`opd-monitoring` と `opr-index` の状態を直した。
- 案（`_ASSUMPTION_`）で反映し、`PO` の確認が要る指摘: F004（未達は課題、目標値の変更は変更要求として登録簿に記録する）、F007（問い合わせ者と利用場面）、F016（運用開始前に未決事項を決める条件）。
- 一部だけ反映した指摘（残りは判断が要る）: F001（目標値・測定期間の案は作っていない）、F005（対象は候補のみで、頻度・RTO・RPO は未決）、F006（対象外の他の境界と運用時間帯）、F008（依存先は候補のみで具体名は未決）、F010（設定変更の承認者・時間帯・ロールバック条件）、F011（復元確認の頻度）、F017（窓口と受付手段）。
- 判断が要る指摘: F009（監視の閾値・通知先・障害判定条件）、F012 と F013（アラート検知率・復旧達成率の目標値、測定期間、証跡、判定者、対象障害）、F014（P1・P2 の条件、連絡先、期限）。`fully-guided` では新しい値を選べないため、`PO` の決定か draft の段で扱う。
- 次の確認: `opd-monitoring`・`opd-incident-response`・`opr-index` の本文と本書の追記（依存、引継ぎ、復元手順の導線）の整合を review で確かめる。復元手順が `opr-index` からたどれるかは未確認。
- 型の気づき: なし
- 適用外の検証: `npm run validate:history-links`（変更は `cli` の運用方針文書 1 件だけで、履歴蓄積ファイルを含まない。）
- 適用外の検証: `specdojo catalog validate`（変更は `cli:docs/ja/product/090-operations/opd-index.md` だけである。）

## 4. 進め方と型の適用

`fully-guided` の磨き込みとして、既存の対象成果物を基準に採点の指摘を修正した。新しい値は選ばず、裏付けのない数値目標・担当・期限などは未決のまま残し、追加した案は `_ASSUMPTION_` とした。対象外に加えた移行期の一時体制は rulebook の位置づけに基づく。F015 と F003 にある「未作成」という前提は現状と合わないため、`opd-monitoring` と `opr-index` の状態を実在に合わせた。未解消の指摘は、値の選定や `PO` の決定が必要なため、決定後か draft の段で扱う。個別の指摘の扱いは申し送りを参照する。recipe は `_MISSING_` のため適用対象がない。型の気づきはなし。
