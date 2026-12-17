---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-rd7w-20261217t034005z-6ef15059
  type: exec-result
  task_id: T-DOC-GRADE-1216-RD7W
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-RD7W/20261217T034005Z-6ef15059/plan.md
  started_at: "2026-12-17T03:40:17.485Z"
  completed_at: "2026-12-17T03:45:59.254Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/routine-operation-guide.md
---

# Edit Result

## 1. 実施内容

- routine運用ガイドの採点指摘のうち、F001〜F008 と F010〜F022 を反映しました。executor は、実装・schema・routine 定義・`command-reference` に照らして直したと報告しています。
- F009（grade の定期評価を別のガイドへ切り出す指摘）は、plan が文書の分割・新設を認めていないため対応せず、判断が要る指摘として申し送ります。
- 変更したのは `cli:docs/ja/specdojo/guides/routine-operation-guide.md` の 1 ファイルです（70 行追加、53 行削除）。
- executor の整形と markdownlint は成功しました。runner の検証も、適用された項目はすべて成功しています。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/routine-operation-guide.md`: 採点指摘（F009 を除く）を反映しました。「grade の単段評価」の章では、翻訳の検証手順、`source_hashes`、`stage_total` の扱い、`grade run` の終了コード一覧、判定・表示化の段の表、Job runner の evidence の説明を削りました。導入部の重複は冒頭の段落へまとめ、参照リンクは「実行経路への委譲」へ移しました。routine の有効・停止の状態は本文に書かず、`specdojo routine list` と各 `rtn-*.yaml` のコメントで確認する形にしました。見出しの名前は変えず、重複していた章番号を含めて 1.4.、1.4.1.、1.5. に振り直しました。

## 3. 申し送り

- 判断が要る指摘 F009: 採点は grade の定期評価を routine 一般のガイドから分けるよう求めるが、この plan は文書の分割・新設を認めていない。選択肢は (A) grade 定期評価の運用ガイドを新設し、本書と `command-reference` の関連ガイドから参照する、(B) 再掲を削った現状の「grade の単段評価」を本書に残す。今回は (B) の状態まで整理した。
- 削除・統合の根拠: 「grade の単段評価」から、翻訳の検証手順、`source_hashes`、`stage_total` の扱い、`grade run` の終了コード一覧、判定・表示化の段の表、Job runner の evidence の説明を削った。同じ情報が `command-reference` の `grade` と `job`、`job-definition-standard` にあることを確かめた。導入部の重複は冒頭の段落へまとめ、参照リンクは「実行経路への委譲」へ移した。
- 有効・停止の状態は変わりやすいため本文に書かず、`specdojo routine list` と各 `rtn-*.yaml` のコメントで確認する形にした（F002・F004）。
- 申し送り: `rtn-grade-recheck`・`rtn-grade-deliverable-recheck`・`rtn-grade-kata` の `inputs` に、Job の必須入力 `by` がない。再開する前に評価者を決めて加える必要がある。本書には確認手順だけを書き、定義は変更していない。
- 申し送り: `rtn-exec-watch-scan` は `interval: 30m` だが、devcontainer の cron は `routine run --due` を毎時しか呼ばないため、実際は毎時になる。本書には実態を書いた。`register-operation-guide` の「30 分ごと」の記述と cron の頻度をどうするかは別途判断が要る。
- 申し送り: `rtn-dashboard-refresh` の実定義は互換の入口 `[dashboard, build]` を使い、本書が新しい routine に勧める `build --only dashboard` と違う。定義は対象外のため変更していない。
- 見出しの名前は変えていない。番号だけ「exec を経由しない specdojo action」を 1.4.、「根拠が変わった文書の朝報告」を 1.4.1.、「grade の単段評価」を 1.5. にした。番号付きアンカーでの参照元は見つかっていない。
- 作業用の tmp/fix-guide.py は、削除コマンドに承認が必要で残っている。未使用で commit の対象外のため、worktree の撤去時に消してよい。

## 4. 進め方と型の適用

- 型の参照: plan では rulebook・併せて適用する rulebook・recipe・sample がいずれも `_MISSING_` のため、型ではなく、plan に展開された指摘と完了の狙いを基準に直しました。 - 照合: executor は、指摘を実装・schema・routine 定義・`command-reference` に照らして反映したと報告しています。 - 削除・統合: 「grade の単段評価」の章から削った説明は、同じ情報が `command-reference` の `grade` と `job`、`job-definition-standard` にあることを確かめたうえで削っています。導入部の重複は冒頭の段落へまとめました。 - 変わりやすい情報: routine の有効・停止の状態は本文に固定せず、確認方法を示す形にしました（F002・F004）。 - 実態の記述: devcontainer の cron は `routine run --due` を毎時呼ぶため、`rtn-exec-watch-scan` は `interval: 30m` でも実際は毎時になります。本書には実態を書きました。 - 未対応: F009 は文書の分割が必要なため対応していません。次のアクションは、grade 定期評価の運用ガイドを新設するか、本書に残すかの判断です。 - 範囲: routine 定義などの対象外のファイルは変更していません。
