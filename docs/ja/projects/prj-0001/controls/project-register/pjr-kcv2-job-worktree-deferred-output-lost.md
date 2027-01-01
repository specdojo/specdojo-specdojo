---
specdojo:
  id: prj-0001:pjr-kcv2-job-worktree-deferred-output-lost
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: review
  priority: high
  owner: PM
  registered_at: "2027-01-01T10:25:45Z"
  derived_from:
    - PJR-1HKX
---

# PJR-KCV2 統合前のレビューを通る Job が延期すると、途中の出力が作業場所ごと消える

## 1. 課題内容

専用の作業場所で流す Job が、ほかの実行と重なって延期（終了コード 75）になったとき、作業場所とブランチを強制的に消している。一部の段が終わっていると、その記録と出力が失われる恐れがある

## 2. 入力

- コードは読んだが、実際には起こしていない（2026-12-31 の実行者の申し送り、2027-01-01 にコードの該当箇所を確認）。場所は `cli:src/exec/run/job.ts` の `runJobWorktreeMode`

## 3. 影響範囲

| 観点         | 影響                                             |
| ------------ | ------------------------------------------------ |
| スコープ     | -                                                |
| スケジュール | -                                                |
| コスト       | -                                                |
| 品質         | 終わった段の記録と出力が消え、同じ作業をやり直す |
| 関係者       | 定期実行でレビュー付きの Job を使う利用者        |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                        |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | 延期の理由を区別せず、終了コード 75 なら作業場所を強制的に消している                                                                                                                                        |
| 対応策   | 段が 1 つでも終わっていれば作業場所を残す。何も始まっていない延期では片付ける                                                                                                                               |
| 依存事項 | なし                                                                                                                                                                                                        |
| 完了条件 | 一部の段の後に延期する場面のテストがあり、記録と出力が残って続けられる。始まっていない延期では片付く。`br-routine-action-routing` の `R-07` と `bps-routine-register-schedule-cycle` の `E-03` が動きと合う |

## 5. 対応結果

- 解決内容:
  - Job が終了コード 75 で終わったとき、`cli:src/exec/run/job.ts` が job run の記録を読む。段が 1 つでも始まっていれば作業場所とブランチを残し、`[routine-job] deferred` の行で場所と理由を示す。始まっていなければ今までどおり片付ける。終了コードは 75 のまま変えない。
  - 同じ `--scheduled-at` と入力で再実行すると、残した作業場所で次の attempt を先頭から実行する（やり直しは先頭からという既存の決まりのまま）。前の attempt と同じ出力しか出ないと `noop` と判定され、統合されずに終わるため、未 commit の出力が残る再実行は commit・review へ進むようにした。
- _ASSUMPTION_: 残す条件は「段が終わった」ではなく「段が始まった」とした。1 段目が途中で延期した場合や、段のない Job がコード 75 で終わった場合も、記録と出力があるため。
- 文書: [[br-routine-action-routing|委譲先と実行制御の判定]] の `R-07` に残す条件と判定例 17 を足し、[[bps-routine-register-schedule-cycle|定期起点の PDCA 運転]] の `E-03` に片付ける場合を足した。[[sysd-job-execution|Job 実行の設計]] と変更履歴も直した。
- 確認結果: 「2 段目で延期 → 残る → 再実行で統合される」と「排他待ちの超過で始まらない → 作業場所もブランチも片付く」の統合テストを `cli:tests/src/exec/job-worktree.integration.test.ts` に足した。executor は実行しておらず、合否は親の検証（`cli:test-integration`）で確かめる。
- 再発防止策: 上の 2 つのテストで守る。

## 6. 関連ドキュメント

- [[br-routine-action-routing]]
- [[bps-routine-register-schedule-cycle]]
- [[sysd-job-execution]]
