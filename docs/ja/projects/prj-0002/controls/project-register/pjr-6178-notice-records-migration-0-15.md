---
specdojo:
  id: prj-0002:pjr-6178-notice-records-migration-0-15
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  registered_at: "2026-12-09T13:48:56Z"
  completed_at: "2026-12-09T13:50:10Z"
  conclusion: 記録は 0.15 の置き場へ移し終え、残った空の result を消した。dry-run 全段 0 件・validate 通過・doctor のお知らせ消失を確かめた
---

# PJR-6178 実行記録を 0.15.0 の置き場と名前へ移す

## 1. 概要

実行記録に 0.15.0 より前の置き場や名前が残っている。配布物の移行の入口 `migrate-records.js` で、`docs/ja/projects/prj-0002/execution` の記録を決まった順番で新しい置き場と名前へ移す。

## 2. 入力

- specdojo 0.15.1 の移行のお知らせ `notice:records-migration-0-15` から起票した（この印で同じお知らせを 2 回は起票しない）

## 3. 完了条件

- `--dry-run` の結果（段ごとの `moves`・`updates`・`missing`・`skipped` の件数）を個票の対応結果に書いてから移す。
- 移した結果を commit する。
- もう一度 `--dry-run` を流すと、どの段も `moves` と `updates` が空になり、`deferred` の段も無い。
- `npx specdojo exec validate --project prj-0002 --records-only` が通る。
- `npx specdojo build --only dashboard --project prj-0002` で実行記録の一覧に移した記録が出る。
- 移せない記録（plan・result の片方または両方が欠けた組と evidence だけの組は `missing`、形の分からない記録は `skipped`）は元の置き場に残る。残ったものは個票の対応結果に理由を書いて残すか、手で片付ける。

## 4. 作業内容

| No  | 作業                                                                                    | 担当                  | 状態 | メモ                                                                         |
| --- | --------------------------------------------------------------------------------------- | --------------------- | ---- | ---------------------------------------------------------------------------- |
| 1   | 同じ project を扱う全員（人・CI・別の clone）の specdojo CLI を 0.15.0 以上にそろえる。 | specdojo-orchestrator | done | 手元の CLI は 0.15.1。prj-0002 の記録は 0c414fa8 で移行済み                  |
| 2   | 対象 project の `exec run`・`exec queue` を止め、残る exec worktree を片付ける。        | specdojo-orchestrator | done | `exec status` は doing なし、`exec/` の worktree なし                        |
| 3   | `migrate-records.js --project prj-0002 --dry-run` を流し、段ごとの件数を確かめる。      | specdojo-orchestrator | done | 対応結果に件数を記載                                                         |
| 4   | `--dry-run` を外して流す。                                                              | specdojo-orchestrator | done | 移す記録が無いため流さない（0c414fa8 で移行済み）。残りの 1 件は手で片付けた |
| 5   | 残りが無いことを確かめて commit する。                                                  | specdojo-orchestrator | done | 52fbdba6（feature/prj-0002/records-cleanup）、721a08c6 で develop へ統合     |
| 6   | exec-events の専用ブランチが有効な project では events の段を専用ブランチで移す。       | specdojo-orchestrator | done | prj-0002 は同期が無効で、events の段も 0 件のため該当しない                  |

## 5. 対応結果

- 移す前の `--dry-run`（2026-12-09）: run-records は `missing` 1 件・ほかは 0 件、run-dirs・item-named-runs・events・record-layout・trial-records はすべて 0 件。run の移行は PJR-479C の移動の作業（0c414fa8）で済んでいた。
- `missing` の 1 件は PJR-G4QN の result（`execution/exec/results/pjr-g4qn-20261011T082829Z-0c63-result.md`、plan 無し）。`status` が `superseded` で全章が `_TODO_` のまま、PJR-G4QN は done のため、残す情報が無いと判断し、indie の承認のもとで消した（52fbdba6、`feature/prj-0002/records-cleanup` を develop へ `--no-ff` で統合 721a08c6）。
- 消した後の確かめ: `--dry-run` はどの段も `moves`・`updates`・`missing`・`skipped` が 0 件で、`deferred` の段も無い。`npx specdojo exec validate --project prj-0002 --records-only` は通る。`npx specdojo doctor` から `records-migration-0-15` のお知らせが消えた。
- `npx specdojo build --only dashboard --project prj-0002` は、prj-0002 に dashboard の設定が無いため「No applicable steps」で何も作らない。この条件は prj-0002 では確かめようが無く、移した記録の一覧は `exec validate --records-only` で代わりに確かめた。
- 残課題: なし。

## 6. 関連ドキュメント

- [[prj-0002:pjr-479c-moved-to-specdojo-specdojo]]: 移動の引き継ぎ。記録の移行（0c414fa8）と残った result の扱いを引き継いだ
- [[prj-0002:pjr-g4qn-lp-tech-stack-evaluation]]: 消した result の元の項目
