---
specdojo:
  id: prj-0001:xer-t-full-docs-opr-index-070-20261231t192839z-f6393585
  type: exec-result
  task_id: T-FULL-DOCS-opr-index-070
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-opr-index-070/20261231T192839Z-f6393585/plan.md
  started_at: "2026-12-31T19:28:52.059Z"
  completed_at: "2027-01-01T02:46:31.763Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/090-operations/opr-index.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/090-operations/opr-index.md` で、採点の指摘 F001〜F020 に対応した。
- 未決の値は決めず、暫定の扱いと判断時期（本書を ready にする前に `OPS` が案を整理し、`PO` が確定する）を示した。`PO` の確定が必要な指摘は申し送りに残した。
- `opd-monitoring` などの状態とリンク、復元対象の範囲、復元の操作と確認対象を実態に合わせた。
- 復元後の一覧生成は、`build --only register` の help と dry-run、出力先ファイルの存在で確かめた。復元そのものの演習はしていない。

## 2. 変更ファイル

- `cli:docs/ja/product/090-operations/opr-index.md`: 採点の指摘に合わせて運用手順を直した。未決事項の暫定の扱いと判断時期、関連する方針・分冊の状態とリンク、復元対象の範囲、復元の操作と確認対象を反映した。月次点検の `_ASSUMPTION_` は `_UNDECIDED_` と暫定の扱いに置き換えた。

## 3. 申し送り

- 判断が要る指摘（F001・F014・F017）: 優先度の条件、初動の期限、応答がない場合の連絡先は PO の確定が必要。本文は暫定の扱いと判断時期（本書を ready にする前）を示すにとどめた。
- 判断が要る指摘（F002・F003・F015）: 月次点検の項目と周期、RTO・RPO と達成判定、復元演習の頻度は PO の確定が必要。
- 判断が要る指摘（F004・F008・F011・F018）: 手元だけにあるデータの喪失を許容するか保全するかは PO の確定が必要。本文は暫定で復元の対象外とした。
- 判断時期「本書を ready にする前に OPS が案を整理し PO が確定する」は本タスクで置いた案で、PO の確認が必要。未決事項を追跡する登録簿の項目は起票していない。
- 別文書の不整合: opd-index の関連ドキュメント導線は opd-monitoring、opd-incident-response、opr-index を「未作成」としているが、ファイルは存在する。本タスクでは変更していない。
- 型の気づき: なし
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- 適用外の検証: `npm run validate:catalog`（docs/ja/projects/ 配下の成果物を変更していない（変更は cli の product 文書のみ））
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T02:44:11.442Z に再開

## 4. 進め方と型の適用

fully-guided の磨き込みとして、既存の `opr-index.md` を直した。決まりの意味を変えないと解けない指摘は、値を決めずに残した。 - F001・F014・F017: 優先度の条件、初動の期限、応答がない場合の連絡先は `PO` の確定が必要である。本文には暫定の扱いと判断時期だけを示した。 - F002・F003・F015: 月次点検の項目と周期、RTO・RPO と達成判定、復元演習の頻度は `PO` の確定が必要である。 - F004・F008・F011・F018: 手元だけにあるデータの喪失を許容するか保全するかは `PO` の確定が必要である。本文では暫定で復元の対象外とした。 次のアクションは、本書を ready にする前に `OPS` が案を整理し、`PO` が確定することである。この判断時期は本タスクで置いた案であり、`PO` の確認が必要である。 rulebook と sample をどう参照し使い分けたかは、executor evidence に記録がない。型の気づきは、executor の申し送りでは「なし」である。
