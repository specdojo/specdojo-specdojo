---
specdojo:
  id: prj-0001:pjr-wtpw-keep-run-logs-out-of-git
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-30T01:09:46Z"
  completed_at: "2026-12-30T07:55:52Z"
  conclusion: 新しい実行のログと計測は commit に入らず、作業ツリーを消す前に統合先の手元へ写る。cli の feature/lighten-run-records に統合した（未送信）
  derived_from:
    - PJR-KFGX
  depends_on:
    - PJR-A13V
---

# PJR-WTPW 実行のログと計測を Git に入れず、作業ツリーを消す前に統合先の手元へ写す

## 1. 概要

PJR-A623 の案 A1。置き場は今のままとし、どの利用者にも効く既定の動きにする

## 2. 入力

- 決定は PJR-KD66、直すところと移し方は PJR-A623 の「案 A」と「互換への影響と移し方」にある
- 2026-12-30 に indie が、記録の軽量化を勧めの案（A1）で進めることを承認した
- 統合先は cli の feature/lighten-run-records。PJR-A13V と hotfix/0.23.1 の直しが入っている

## 3. 完了条件

- 新しい実行の `*.log` と `parent-validation-metrics.jsonl` が、register・schedule・trial のどれでも commit に入らない。`.gitignore` を更新していない利用者でも同じである
- 作業ツリーを消すすべての経路（統合の後、手での削除、やり直し）で、消す前にログと計測が統合先の手元へ写る。写せないときは警告にとどめ、統合は失敗にしない
- `log_refs` の指すファイルが無くても、再開・監視・ダッシュボード・記録の検査がエラーにならない。手元にログだけが残った run を、記録の検査が欠けと数えない
- `config init` が足す `.gitignore` の行と、すでに記録を Git に入れている利用者の移し方が、日本語と英語のガイドと移行のお知らせにある
- 上を自動テストで確かめてある。全体の検査は、親の検証で確かめる
- CHANGELOG は変えず、載せる文案を申し送りに書いてある

## 4. 作業内容

| No  | 作業                                          | 担当 | 状態 | メモ                               |
| --- | --------------------------------------------- | ---- | ---- | ---------------------------------- |
| 1   | 案 A1 を確かめる                              | PO   | done | 2026-12-30 に indie が承認         |
| 2   | commit の対象から外し、統合先へ写す処理を足す | DEV  | done | 削除・破棄の経路に写す処理を足した |
| 3   | 検査・テスト・文書・移行のお知らせを直す      | DEV  | done | テストの実行は親の検証で行う       |

## 5. 対応結果

### 5.1. 実施内容

- commit の対象を選ぶ共通の処理（`worktreeStatusPaths`）で、まだ追跡していない `*.log` と `parent-validation-metrics.jsonl` を外した。`.gitignore` の内容によらず、register・schedule・job・trial の run の場所に効く
- 呼び出し元がパスを明示する commit（停止の記帳、checkpoint）でも、未追跡のログと計測を stage と commit の両方の対象から外した。ignore 済みのログで `git add` が失敗し、項目が `waiting` に遷移せず元の原因も出ない不具合を、これで直した。追跡済みのログの扱いは変えていない
- 作業ツリーを消す前に、ログと計測を統合先の同じ場所へ写すようにした。統合の後、手での削除、やり直しでの破棄のどれも通る。統合先に違う中身があれば追記し、写せないときは警告にとどめる
- ログの無い run を再開・記録の検査が読めるようにし、ログだけが残った run を記録の欠けと数えないようにした
- `config init` が足す `.gitignore` に、ログと計測の行を足した
- 日本語と英語のガイド・リファレンスを直し、移し方の節を [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]] に足した。移行のお知らせも足した

明示したパスで `git add` を呼ぶほかの箇所も、コードを読んで確かめた。次のとおり、未追跡のログのパスは渡らない。

| 箇所                                                                                   | 渡るパス                                                           |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `src/grade/commit.ts`                                                                  | `worktreeStatusPaths` にあるものだけに絞られる                     |
| `src/routine/sync.ts`                                                                  | lease と公開の印の JSON と、`worktreeStatusPaths` で選んだ reports |
| `src/exec/trailing-records.ts`、`src/exec/run/job.ts`、`src/exec/run/register-core.ts` | `worktreeStatusPaths` で選んだもの                                 |
| `src/register/register.ts`、`src/exec/events.ts`                                       | 個票とイベント                                                     |
| `src/exec/handoff.ts`                                                                  | 保護された設定の案の対象。ログが混ざっても stage で除かれる        |
| `src/exec/worktree-ops-merge.ts`、`src/exec/repo-integration-sync.ts`                  | 衝突したファイルと再計算した翻訳。どちらも追跡済み                 |
| `src/exec/trial-commands.ts`、`src/exec/worktree-backup.ts`                            | 全体を stage した後に、新しく入ったログを外す                      |
| `src/migrations/`、`src/exec/move-events.ts`                                           | 移すファイルと書き換えた記録。run のログを新しく追跡する処理は無い |

自動テストは、ignore の行が有る場合と無い場合の両方で、checkpoint の失敗、統合の失敗と再開、中断の記帳を確かめる形にした。

### 5.2. 成果物

いずれも cli リポジトリにある。

- `src/exec/run-logs.ts`、`src/shared/run-records.ts`、`src/shared/git.ts`、`src/shared/specdojo-gitignore.ts` と、`src/exec/` の統合・再開・検査・停止の記帳の処理
- `tests/src/exec/run-logs.integration.test.ts` と、関係する既存のテスト（再開後は `register-pipeline-e2e-runs`・`register-wait-index`・`trailing-records`・`worktree-ops` を直した）
- `templates/notices/run-logs-untracked-0-24.yaml`
- `docs/ja/specdojo/` と `docs/en/specdojo/` のガイド 5 件とリファレンス 3 件、`docs/ja/product/010-business-specs/020-data-model/sld-specdojo.md`

### 5.3. 仮定と残課題

- _ASSUMPTION_: 入れる版は 0.24.0 とした。変わるときは、お知らせのファイル名と `min`、ガイドの版の記載、お知らせのテストを直す
- すでに Git で追跡しているログは、これまでどおり commit の対象に残る。止めるには、ガイドの手順で管理から外す
- prj-0001 自身の `.gitignore` の更新と、追跡中のログを管理から外す作業は、この項目では行っていない
- 手元に残るログを日数で消す処理は、この項目に含めていない
- 作業の中で流した自動テストは、最後に直した `register-wait-index` の 1 ファイルだけで、8 件とも通った。型検査・lint・全体のテストは親の検証で確かめる

### 5.4. CHANGELOG の文案

- 変更: 実行のログ（`*.log`）と検証の計測（`parent-validation-metrics.jsonl`）を commit に含めないようにしました。作業ツリーを消す前に、統合先の同じ場所へ写します。写せないときは警告を出し、統合は続けます
- 移行の注意: すでに Git で追跡しているログは、自動では管理から外れません。`specdojo config init` で `.gitignore` を更新し、plan/result ライフサイクルガイドの「ログと計測を Git の管理から外す」の手順で外してください。手元のファイルは残ります

## 6. 関連ドキュメント

- 決定: [[prj-0001:pjr-kd66-project-repository-layout|PJR-KD66]]
- 調査と案: [[prj-0001:pjr-a623-run-records-usage-survey|PJR-A623]]
- 元の項目: [[prj-0001:pjr-kfgx-lighten-run-records|PJR-KFGX]]
- 直した文書: [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]、[[specdojo:exec-outcome-guide|exec結果の判定・再開ガイド]]、[[specdojo:exec-worktree-guide|exec worktreeガイド]]
