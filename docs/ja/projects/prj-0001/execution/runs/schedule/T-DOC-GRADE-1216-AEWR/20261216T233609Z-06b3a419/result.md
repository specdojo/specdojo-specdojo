---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-aewr-20261216t233609z-06b3a419
  type: exec-result
  task_id: T-DOC-GRADE-1216-AEWR
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-AEWR/20261216T233609Z-06b3a419/plan.md
  started_at: "2026-12-16T23:36:21.664Z"
  completed_at: "2026-12-16T23:41:48.392Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/people-and-organization-definition-standard.md
---

# Edit Result

## 1. 実施内容

- 人と組織の定義標準の採点指摘 22 件のうち 20 件を解消した。major の F002・F006・F009・F013・F016 はすべて解消した。
- F015（運用区分と規模の対応）と F022（agent 委任の「原則不可」）は、決まりの意味の変更を伴うため本文を変えず、判断が要る指摘として申し送った。
- executor が実行した `prettier` と `markdownlint` は成功した。runner の検査では、適用された `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema` が成功した。ほかの検査は変更内容により非適用だった。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/standards/people-and-organization-definition-standard.md`: 採点指摘を反映した。冒頭に主旨と使う場面を、「目的」に適用対象を加え、「禁止事項」を理由の列を持つ表にした。概念表は「用語定義」と、規模別のロール構成表は採用区分だけの 1 表にまとめた。`pm-members.yaml` のフィールド表は削除し、公開文書で `email` を `null` とする推奨を残した。見出し「Member 側では `role` を使う」は「Member 側では `roles` を使う」に変えた。

## 3. 申し送り

- 判断が要る指摘 F015: 「最小運用」「標準運用」「拡張運用」の定義と、小規模・中規模・大規模との対応がない。食い違う記述は、「中規模プロジェクト」の「中規模以上では RACI の導入を検討する」と、「ファイル別の責務」の「`pm-raci.md` は、標準運用以上で使用する」。選択肢: (1) 最小＝小規模、標準＝中規模、拡張＝大規模と読み替えて規模の区分に統一し、RACI は中規模以上で「検討」にそろえる。(2) 同じ対応で、中規模以上では RACI を「使用する」にそろえる。(3) 運用の区分を規模とは別の軸として定義する。どれも RACI の必須性を変えるため本文は変えていない。決めた後は `specdojo:pm-raci-rulebook` の「全体方針」も同じ語を使っているため追従が要る。
- 判断が要る指摘 F022: 「Agent 委任方針」の表は、技術方針の最終決定・品質基準の最終決定・リリース可否判断を agent 委任「原則不可」とするが、「禁止事項」は agent に最終承認責任を持たせることを例外なく禁じている。選択肢: (1) 3 行を「不可」にし、最終判断の列を対応 Role の人間と明示する。(2) 「原則不可」を残し、例外の条件と承認者を書く。例外の範囲を変えるため本文は変えていない。
- 見出しの変更: F020 の解消のため、「Member 側では `role` を使う」を「Member 側では `roles` を使う」に変えた。cli の docs と prj-0001 の 020・030 配下を検索し、この見出しを参照する文書は見つからなかった。
- 他文書の追従候補: `specdojo:pm-members-rulebook` の「本文要件」にある「上位の人と組織の定義標準では任意の `roles` も、本形式では必須かつ 1 件以上です」は、本標準が人間の `roles` を 1 件以上としたため古くなった。本タスクの範囲外のため変更していない。
- 統合・削除の根拠: 「目的」の概念表は「用語定義」と重複するため代表例の列ごと統合した。規模別の 3 つのロール構成表は「標準ロール」の責務の再掲だったため、採用区分だけの 1 表にした。大規模の併用文書の表は「ファイル別の責務」の冒頭の一覧へ移した。`pm-members.yaml` のフィールド表は `pm-members.schema.yaml` と `specdojo:pm-members-rulebook` の再掲のため削除し、公開文書で `email` を `null` とする推奨だけを残した。
- 指摘にない確認事項: 「標準ロール」の表は大規模での `DEV` を「原則独立させる」とし、「規模別の採用パターン」は大規模での `DEV` を「必要時」とする（どちらも既存の記述）。採用する場合は独立させるという意味なら両立するが、意図の確認を勧める。
- rulebook・recipe・sample は plan で `_MISSING_` のため、章構成は既存の本文と `specdojo:standard-authoring-standard` を基準にした。実装の照合には、finding が挙げる schema・rulebook・command-reference と、CLI の名簿読み込み・strategy 生成のソースを読み取り専用で参照した。
- 作業用の空ファイル `tmp/edit.py` が project の worktree に残っている。削除コマンドが承認待ちで実行できなかった。`tmp/` 配下のため commit の対象外。
- rate limit後に carbon-executor から opus-executor へ切り替え、2026-12-16T23:37:31.551Z に再開

## 4. 進め方と型の適用

- 型の扱い: rulebook・recipe・sample は plan で `_MISSING_` のため、章構成は既存の本文と `specdojo:standard-authoring-standard` を基準にした。 - 照合: 指摘が挙げる schema・rulebook・command-reference と、CLI の名簿読み込み・strategy 生成のソースを読み取り専用で参照した。 - 重複の整理: 「目的」の概念表は「用語定義」と重複するため、代表例の列ごと統合した。規模別の 3 つのロール構成表は「標準ロール」の責務の再掲だったため、採用区分だけの 1 表にした。大規模の併用文書の表は「ファイル別の責務」の冒頭の一覧へ移した。 - 削除: `pm-members.yaml` のフィールド表は `pm-members.schema.yaml` と `specdojo:pm-members-rulebook` の再掲のため削除した。 - 未解消の F015: 運用区分と規模の対応を決めると RACI の必須性が変わるため、本文を変えていない。次のアクションは、申し送りの選択肢から判断し、決定後に `specdojo:pm-raci-rulebook` の「全体方針」を追従させること。 - 未解消の F022: 「不可」にするか例外の条件と承認者を書くかは例外の範囲を変えるため、本文を変えていない。次のアクションは、申し送りの選択肢から判断すること。
