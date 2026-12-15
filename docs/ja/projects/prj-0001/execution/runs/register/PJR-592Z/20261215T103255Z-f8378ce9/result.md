---
specdojo:
  id: prj-0001:xer-pjr-592z-20261215t103255z-f8378ce9
  type: exec-result
  task_id: PJR-592Z
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-592Z/20261215T103255Z-f8378ce9/plan.md
  started_at: "2026-12-15T10:33:07.053Z"
  completed_at: "2026-12-15T10:37:37.787Z"
  agent: sonnet-executor
  block_reason: "parent validation failed: cli:lint-md-changed"
---

# Edit Result

## 1. 実施内容

- 2 回目の指摘を `cli` の sample 6 件（`nfr-availability-sample`, `nfr-integrity-sample`, `nfr-performance-sample`, `nfr-security-safety-sample` および関連する `opr-incident-sample`, `opr-backup-restore-sample`）と個票の対応結果へ反映しました。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/samples/nfr-availability-sample.md`: `nfr-availability-sample` の内容を修正。
- `cli:docs/ja/specdojo/samples/nfr-integrity-sample.md`: `nfr-integrity-sample` の内容を修正。
- `cli:docs/ja/specdojo/samples/nfr-performance-sample.md`: `nfr-performance-sample` の内容を修正。
- `cli:docs/ja/specdojo/samples/nfr-security-safety-sample.md`: `nfr-security-safety-sample` の内容を修正。
- `cli:docs/ja/specdojo/samples/opr-backup-restore-sample.md`: `opr-backup-restore-sample` の内容を修正。
- `cli:docs/ja/specdojo/samples/opr-incident-sample.md`: `opr-incident-sample` の内容を修正。

## 3. 申し送り

- `nfr-availability-sample`: 紙への切替時期は `opr-incident-sample`（30 分で PO、15 分連絡不能で店番担当）に揃えた（`_ASSUMPTION_`）。
- `nfr-availability-sample`: 障害前の当日取引は別の証跡で戻さず許容する損失とした（`_ASSUMPTION_`）。`opr-backup-restore-sample` の RPO の行と復元手順 5 を揃えた。
- `nfr-performance-sample`・`nfr-security-safety-sample` の運用・検証の章の比率は文字数を再計測しておらず、型の grade の再実行（オーケストレーター）で確かめる。
- 型の grade の再実行は未実施（個票の作業内容 4 は `open` のまま）。
- `nfr-availability-sample`: 紙への切替時期は `opr-incident-sample`（30 分で PO、15 分連絡不能で店番担当）に揃えた（`_ASSUMPTION_`）。
- `nfr-availability-sample`: 障害前の当日取引は別の証跡で戻さず許容する損失とした（`_ASSUMPTION_`）。`opr-backup-restore-sample` の RPO の行と復元手順 5 を揃えた。
- 型の grade の再実行は未実施（個票の作業内容 4 は open のまま）。

## 4. 進め方

指摘に基づき、`cli` 内の各種 NFR および OPR サンプル文書を修正しました。特に `nfr-availability-sample` における障害発生時の対応手順を `opr-incident-sample` の内容と整合させる調整を行っています。運用の比率に関する検証については、次回の `grade` 実行での確認を予定しています。
