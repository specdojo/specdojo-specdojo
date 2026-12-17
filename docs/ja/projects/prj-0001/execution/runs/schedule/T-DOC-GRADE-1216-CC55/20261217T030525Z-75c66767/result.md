---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-cc55-20261217t030525z-75c66767
  type: exec-result
  task_id: T-DOC-GRADE-1216-CC55
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-CC55/20261217T030525Z-75c66767/plan.md
  started_at: "2026-12-17T03:05:38.656Z"
  completed_at: "2026-12-17T03:12:24.588Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/review-guide.md
---

# Edit Result

## 1. 実施内容

- レビューガイド（`cli:docs/ja/specdojo/guides/review-guide.md`）の finding 15 件のうち、F001〜F006 と F008〜F015 の 14 件を直しました。major は F003 と F009 です。
- F003 は、評価し直さないという判断の言い直しを「レビューの役割」に集約し、実行時の原則は共通規約への参照に置き換えました。F009 は、文体を「です・ます」体に統一し、概要を短くしました。
- F005 で削った仕組みの説明は、コマンドリファレンス・共通レビュー観点一覧・Rulebook 記述標準に同じ情報があることを確かめてから、参照に置き換えました。
- F007 は文書の分割が必要なため、判断が要る指摘として申し送ります。見出し名・ID・`status` は変更していません。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/review-guide.md`: grade の指摘 F001〜F006・F008〜F015 を直しました。重複する説明の集約と参照への置き換え、「です・ます」体への統一、概要の短縮などです。指摘外では、`coverage_types` の説明例を、観点定義に `coverage_types` を持たない `vp-qe-omissions-consistency` から `vp-ba-requirements-completeness` へ直しました。

## 3. 申し送り

- 判断が要る指摘 F007（文書の分割）: 「grade と共有する評価属性・rubric」は観点定義を保守する人向けで、review 実施者向けの本書とは読者と更新契機が異なる。選択肢は (a) 「grade が評価する観点」の章と「共通観点とプロジェクト差分」を grade・観点定義の独立したガイドへ移す、(b) 本書に残す。(a) の場合は `dct-framework-docs` への登録と、用語集 `gl-quality`・コマンドリファレンス・全体概要ガイドなど review-guide を参照する箇所の見直しが要る。今回は (b) のまま、仕組みの説明を参照へ置き換えて分量だけ減らした。
- 判断が要る食い違い（既存、finding 外）: 本書の「成果物 grade と review result の責務境界」は、完成版レビューのタスクと gate `G-*-review-pass` を「人の合意形成・最終承認のゲート」とする。一方、Schedule設計ガイドの標準フローでは `review-pass` の実行者は `agent` で、人の確定は後続の `finalize-pass` が担う。選択肢は (a) 人の最終承認を `finalize-pass` とし、本書の記述を改める、(b) gate の通過を人が判断する決まりとして Schedule設計ガイドに明記する。決まりの意味に関わるため本書の記述は変えていない。
- worktree の `tmp/edit-review-guide.py` は使わなかった編集用スクリプト。実行も削除も許可されず残っている。`tmp/` 配下のため commit の対象外で、worktree の片付けと一緒に消してよい。

## 4. 進め方と型の適用

指摘の対象である既存の対象成果物を直しました。F005 の仕組みの説明は、参照先のコマンドリファレンス・共通レビュー観点一覧・Rulebook 記述標準に同じ情報があることを確かめてから、参照に置き換えました。F007 は文書の分割にあたるため、本タスクでは分割せず、仕組みの説明を参照へ置き換えて分量を減らすにとどめました。指摘外の `coverage_types` の説明例も、観点定義の内容に合わせて直しました。
