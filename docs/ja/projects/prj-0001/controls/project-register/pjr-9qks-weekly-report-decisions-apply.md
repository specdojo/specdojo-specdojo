---
specdojo:
  id: prj-0001:pjr-9qks-weekly-report-decisions-apply
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T22:03:50Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-26T00:16:48Z"
  conclusion: 週報の決定（統合前の確認・手での訂正・件数と主な項目・読めないときの扱い）を設計 3 件に反映した。Job の定義の差分の案は、保護された設定なので indie の承認を待つ
  derived_from:
    - PJR-MY8Z
  commit_type: docs
  commit_scope: product
---

# PJR-9QKS 週次進捗報告の決定を、設計と Job の定義に反映する

## 1. 概要

統合前の review と agent の指名、誤りの手での訂正、登録簿の変化は件数と主な項目、記録が読めないときの失敗の扱いを、設計と Job に反映する

## 2. 入力

- indie の決定（2026-12-26）: 週報の Job に統合前の review と agent の指名を足す（PJR-3W9E）。作り直しの機能は作らず、訂正の理由を書いて同じファイルを直す（PJR-68Y6）。登録簿の状態変化は件数と主な項目だけにし、今の 5 章に収める（PJR-K0QZ）
- PJR-733J の結果: 記録が読めずに止まっても、agent が正常終了すると `noop` になり、同じ週を作り直せない。Job の `task` の直し方の案がその個票にある
- 週報のファイル名の形が、カタログと rulebook で違う（PJR-MY8Z の申し送り）
- 主な項目の選び方の案: 優先度が high のものと、判断を待つもの

## 3. 完了条件

- 週次進捗報告の帳票仕様が 3 つの決定に合い、「メモ / 将来課題」の解けた行が消えるか、残る作業だけになる。rulebook は変えない。
- Job の定義の差分の案（agent の指名、統合前の review、記録が読めないときに `incomplete` で終える指示、件数の置き場所）を、そのまま当てられる形で対応結果に書く。Job の定義は保護された設定なので変えない。
- 採点の結果が無い週報を、共通の review の手順が `grade-stale` で止めないかをコードと手順で確かめ、止まるなら Job の review の指示の案に含める。
- ファイル名の形の違いを確かめ、そろえる案とお勧めを書く。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                        |
| --- | -------------------------------------------- | ---- | ---- | --------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | Job の review の手順とコード、`grade list` の応答、ファイル名の形を確かめた |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 設計 3 件を直した。コードは変えていない。product の設計に英語版は無い       |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 確認に使った仮の報告はオーケストレーターが消した。無くなったことを確かめた  |

## 5. 対応結果

### 5.1. 帳票仕様に反映したこと

- PJR-3W9E: 統合前の review に合格した報告だけを統合すること、合格しないときの扱いを書いた。
- PJR-68Y6: 誤りは同じファイルを手で訂正し、理由を書く。「次回の報告に訂正を書く」という記述は消した。
- PJR-K0QZ: 登録簿の状態変化を件数と主な項目に改め、照合を件数の一致に直し、章ごとの置き場所と選び方を書いた。
- PJR-733J: 記録が読めないときは未完了（`incomplete`）として報告することを書いた。
- 「メモ / 将来課題」の解けた 4 行を消し、残る作業を「Job の定義への反映」の 1 行にした。rulebook は変えていない。

### 5.2. 採点の結果が無い週報は `grade-stale` で止まるか

止まりうる。実際の agent での review は流していないため、必ず止まるとまでは言えない。

- `cli:src/job/job.ts` の `generateJobReviewPlan` は、Job の review plan にも共通の判断手順を入れる。この手順は、評価結果が無い、または `grade list --changed-only` が対象のパスを出せば `grade-stale` とするよう求める。
- 仮の報告を 1 件置いて `grade list --target deliverable --changed-only` を流すと、そのパスが出た。手順どおりなら `grade-stale` になる。
- `cli:src/exec/run/job.ts` は `complete` と `complete-with-findings` 以外を統合せず、worktree に残す。
- Job 用の雛形の判断手順だけなら `complete` を選べるため、2 つの手順が食い違い、結果は agent の読み方で変わる。
- 直し方: `edit` の Job の `task.description` は、review plan の「Job 固有の確認事項」にもそのまま入る。`task.review` に指示を書く欄は無いので、`task.description` に review への指示を足す。

### 5.3. Job の定義の差分の案

保護された設定なので適用していない。案の全文は `job.schema.yaml` の検証に通った。リポジトリの最上位で `git apply` に渡せる。

```diff
diff --git a/docs/ja/projects/prj-0001/jobs/job-weekly-report.yaml b/docs/ja/projects/prj-0001/jobs/job-weekly-report.yaml
--- a/docs/ja/projects/prj-0001/jobs/job-weekly-report.yaml
+++ b/docs/ja/projects/prj-0001/jobs/job-weekly-report.yaml
@@ -9,10 +9,35 @@ inputs:
 task:
   mode: edit
   owner: PM
+  agent:
+    executor: sonnet-executor
+    reporter: sonnet-reporter
   description: |
     {{inputs.period}} のSchedule完了実績、registerの状態変化、課題、翌週予定を確認し、
     reporting/progress-reports配下へ期間で一意な週報を作成する。
+    期間・ファイル名・表示項目・集計は帳票仕様 bds-progress-report に、章立てと記法は
+    specdojo:pr-rulebook に従う。
+
+    登録簿の状態変化は全件を並べず、章も足さない。起票・完了・保留の件数を「完了事項」の
+    表の前に 1 文で書き、0 件も省かない。主な項目（優先度が high のものと、判断を待つもの）
+    だけを、完了は「完了事項」、未解決のリスク・課題は「リスク・課題」、判断待ちは
+    「次期予定」に、PJR の ID を付けて書く。
+
+    元にする記録（execの状態記録、Scheduleの定義、登録簿の個票と状態変化）に読めないものが
+    あれば、週報を作らず、推測で補わずに停止する。その場合は executor の報告の
+    completion_status を必ず incomplete とし、読めなかった記録のパスを final_message と
+    handoff に書く。complete として報告しない。前回の週報が無いことは停止の理由にしない。
+
+    統合前の review だけへの指示: 週報は grade の対象にしない。共通の判断手順のうち評価結果の
+    鮮度と有無の確認は行わず、評価結果が無いことを理由に grade-stale・grade-unavailable と
+    しない。評価結果の確認には「週報は grade の対象外」と書く。代わりに、期間、件数、
+    主な項目の選び方、記載した ID と状態を元の記録と照合し、合えば complete、統合を妨げない
+    指摘だけなら complete-with-findings、食い違いか欠落があれば incomplete とする。
   targets:
     - pr-progress-report
+  review:
+    agent:
+      executor: opus-review-executor
+      reporter: sonnet-reporter
 run:
   idempotency_key: "{{job_id}}:{{inputs.period}}"
```

### 5.4. ファイル名の形

| 場所                                                           | 形                     | 日付         |
| -------------------------------------------------------------- | ---------------------- | ------------ |
| [[specdojo:pr-rulebook]]・帳票仕様                             | `pr-<yyyy-mm-dd>-<nn>` | 期間の終了日 |
| カタログ `dct-project-management.yaml` の `pr-progress-report` | `pr-{yyyy}-{mm}-{dd}`  | 報告日       |

お勧めは、カタログを rulebook に合わせること。帳票仕様も rulebook の形で、rulebook は変えない決定だからである。カタログの値は形式の検査と一覧の表示だけに使われ、週報もまだ無いため、影響は小さい。逆に rulebook をカタログへ合わせると、rulebook と sample の日英と帳票仕様の直しが要る。この項目は案までなので、どれも変えていない。

- `instance_id_pattern` を `pr-{yyyy}-{mm}-{dd}-{nn}` に、`note` を「yyyy-mm-dd は報告期間の終了日、nn は同日内の連番」に変える。
- 同じ形が `cli:docs/ja/specdojo/templates/dct-project-management-template.yaml` と、[[specdojo:dct-rulebook]] の例にもある。英語版と一緒に直す。

### 5.5. 迷って選んだこと

- _ASSUMPTION_: 件数は「完了事項」に置いた。5 章のうち、期間内の変化を書く章はここだけである。
- _ASSUMPTION_: 完了は `done`・`decided`、保留は `waiting`・`deferred` とした。`rejected` は、起票・完了・保留のどれでもないため数えない。
- _ASSUMPTION_: 主な項目は入力の案に従い、期間内に状態が変わったものに限った。判断を待つものは、状態が `review` の項目と、未完了の `decision`・`question` とした。
- _ASSUMPTION_: `noop` で終わって報告が無い週は、作り直しの機能を作らない決定に沿って、手で報告を作るとした。
- agent の指名: 書く agent は exec-defaults の medium に合わせた。review は、採点と夜間実行の Job が使う `claude-expert-review-executor`・`claude-reporter` の実体にした。書く側の reporter も同じにそろえ、PJR-733J の案の `gemma26-reporter` から変えた。適用する人が選び直してよい。

### 5.6. 残ること

1. Job の定義の案を、利用者の承認を得て適用する。
2. 適用した後、過ぎた週で 1 回流し、review の判定と統合を確かめる。壊れた記録で `incomplete` になるかも確かめる。どちらも実際の agent が要る。
3. review を付けると、失敗した Run は古い commit の worktree に残り、再実行もその worktree を使う。直した記録が見えないため、帳票仕様では破棄してから再実行するとした。これはコードを読んで判断したもので、試していない。
4. カタログのファイル名の形をそろえる（上の案）。
5. PM が報告を確認する経路は決まっていない。review の判定は agent が行うため、[[bps-reporting-consistency-delegation]] の未決事項に残した。

### 5.7. CHANGELOG に書く事項

なし。変えたのは設計の文書だけで、利用者の使い方は変わらない。

### 5.8. 変更したファイル

- `cli:docs/ja/product/010-business-specs/040-user-interface-model/bds-progress-report.md`: 決定と失敗の扱いを反映した。
- `cli:docs/ja/product/040-system-design/sysd-job-execution.md`: 「週報作成」に統合前の review と、記録が読めない場合を足した。
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-reporting-consistency-delegation.md`: 未決事項の根拠を PJR-3W9E の決定に合わせた。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-my8z-decision-material-progress-and-acceptance]]
