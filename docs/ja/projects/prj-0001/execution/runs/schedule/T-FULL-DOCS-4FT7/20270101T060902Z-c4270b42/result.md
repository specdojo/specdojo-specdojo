---
specdojo:
  id: prj-0001:xer-t-full-docs-4ft7-20270101t060902z-c4270b42
  type: exec-result
  task_id: T-FULL-DOCS-4FT7
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-4FT7/20270101T060902Z-c4270b42/plan.md
  started_at: "2027-01-01T06:09:18.176Z"
  completed_at: "2027-01-01T07:30:50.435Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/040-system-design/sysd-critical-flows.md
---

# Edit Result

## 1. 実施内容

- executor の報告では、`sysd-critical-flows` の採点指摘 F001〜F012 を直した。
- F013（`flow_id` の保存先などの `_TODO_`）は、人の判断が要る印として残した。
- quota で provider が再開時刻を示した場合の設計（AC-05）と実装の差は、判断が要る指摘として残る。実装と方針のどちらを改めるかは PO が判断する。
- 分量の指摘（F006・F007）は、近似の文字数で上限内と確認した。採点と同じ算出ではない。
- テストは実行せず、所在だけを確認した。runner が実行した適用対象の検査（Markdown、frontmatter、Mermaid、D2、schema）は成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/040-system-design/sysd-critical-flows.md`: 採点指摘 F001〜F012 に対応して本文を修正した（差分は 37 行追加、42 行削除）。F013 の `flow_id` に関する `_TODO_` は残した。

## 3. 申し送り

- 判断が要る指摘: quota で provider が再開時刻を示した場合、設計（AC-05）は自動再開しないことを求めるが、src/exec/limit.ts は自動再開の対象にする。実装と方針のどちらを改めるかは PO の判断（CF-U03）。
- F013: `flow_id` の保存先・既存 ID による代替の可否の `_TODO_` は、CF-U05 で人が決めるまで残す。
- F006・F007 の分量は、空白と連続ハイフンを詰めた文字数からの近似で、sample 比 約 1.49、運用・検証の章 約 29%。上限との余裕が小さいため、再採点で確かめる。
- 契約一覧（cbt-contracts）に、V-01（PR の承認と保護）と V-03（register の ID 衝突復旧）に当たる行がない。行の追加を QE が検討する。
- 型の気づき: specdojo:sysd-critical-flows-sample、文書全体の分量。sample はフロー 2 件だが rulebook は最大 5 件を許すため、5 件の文書は sample 比の上限 1.5 倍に当たりやすい。直し方の案は、フロー件数で比を補正するか、5 件の場合の目安を rulebook に示すこと。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- 適用外の検証: `specdojo catalog validate`（変更はプロダクトリポジトリの文書だけで、docs/ja/projects/ の成果物を変更していない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T07:25:59.288Z に再開

## 4. 進め方と型の適用

plan の指定は fully-guided（既存成果物の磨き込み）で、executor は対象成果物の採点指摘に対応した。F001〜F012 を直し、F013 は人の判断が要る印として残した。quota の自動再開をめぐる設計と実装の差は、決まりの意味に関わる判断として PO に申し送る。分量は、空白と連続ハイフンを詰めた文字数の近似で確認した（sample 比は約 1.49、運用・検証の章は約 29%）。テストは所在の確認にとどめた。rulebook・recipe・sample の読み込みと使い分けの詳細は、executor evidence に記録がない。型の気づきは、executor の申し送りのとおり sample の分量比に関する 1 件である。
