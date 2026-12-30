---
specdojo:
  id: prj-0001:pjr-vfgp-expire-local-run-logs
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
  registered_at: "2026-12-30T01:09:54Z"
  completed_at: "2026-12-30T08:23:28Z"
  conclusion: 閉じて 7 日たった実行のログと計測を、exec run の開始時に手元から消すようにした。日数は設定で変えられる。cli の feature/lighten-run-records に統合した（未送信）
  derived_from:
    - PJR-KFGX
  depends_on:
    - PJR-WTPW
---

# PJR-VFGP 項目が閉じて指定した日数がたった実行のログと計測を、手元から消す

## 1. 概要

手元にたまるログを自動で片付ける。既定の日数は 7 日とし、設定で変えられるようにする

## 2. 入力

- 決定は PJR-KD66、残す条件は PJR-A623 の「案 A」にある

## 3. 完了条件

- 項目が閉じて（schedule のタスクは complete から、job は終わってから）指定した日数がたった run のログと計測だけが消える。`job-run.json` は消えない
- Git が追跡しているファイル、閉じていない項目、止まっている run、作業ツリーが残っている run の分は消えない
- 日数は設定で変えられ、消さない設定もできる。消した件数が分かる
- 上を自動テストで確かめ、日本語と英語のガイドに書いてある。全体の検査は、親の検証で確かめる

## 4. 作業内容

| No  | 作業                     | 担当 | 状態 | メモ                                                       |
| --- | ------------------------ | ---- | ---- | ---------------------------------------------------------- |
| 1   | 消す処理と設定を足す     | DEV  | done | `exec run` の開始時に消す。日数は `run.log_retention_days` |
| 2   | 自動テストとガイドを足す | DEV  | done | テストの実行と全体の検査は親の検証で確かめる               |

## 5. 対応結果

### 5.1. 実施内容

- `exec run` の開始時に、閉じて 7 日以上たった run の追跡していないログと計測を消し、件数を表示する（`cli:src/exec/run-log-expiry.ts`）。`--dry-run` では消さない。
- 日数は `projects.<project-id>.run.log_retention_days`（0 以上の整数か `false`）で変える。それ以外の値は設定の読み込みでエラーにする（`cli:src/shared/run-log-retention.ts`）。
- テストは `cli:tests/src/exec/run-log-expiry.integration.test.ts`。ガイドと設定リファレンスは日本語と英語を更新した。

### 5.2. 判断した点

- 閉じた状態は `done`・`decided`・`rejected` と、schedule の `complete`・`cancel`。`deferred` は後で再開するため残す。
- 「止まっている run」は、閉じた項目でも `pipeline-state.json` に `running`・`failed`・`blocked`・`rate_limited` の段が残る run を指すと読んだ（消すと戻せないため、残す側にした）。
- `exec run --job` は job の run だけを片付ける。この経路は専用ブランチを取り込まず、登録簿の状態が古い可能性があるため。

### 5.3. 残課題

- 閉じた項目でも、止まったままの古い run のログは残る。これも消すかは、たまる量を見て判断する。

## 6. 関連ドキュメント

- 決定: [[prj-0001:pjr-kd66-project-repository-layout|PJR-KD66]]
- 残す条件: [[prj-0001:pjr-a623-run-records-usage-survey|PJR-A623]]
