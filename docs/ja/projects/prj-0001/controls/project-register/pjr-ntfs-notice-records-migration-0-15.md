---
specdojo:
  id: prj-0001:pjr-ntfs-notice-records-migration-0-15
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  registered_at: "2026-12-08T14:18:28Z"
  completed_at: "2026-12-08T21:30:49Z"
  conclusion: run-dirs の段で 1 組を移して commit した。再度の dry-run は空、records-only の検証と dashboard の一覧も確かめた
---

# PJR-NTFS 実行記録を 0.15.0 の置き場と名前へ移す

## 1. 概要

実行記録に 0.15.0 より前の置き場や名前が残っている。配布物の移行の入口 `migrate-records.js` で、`docs/ja/projects/prj-0001/execution` の記録を決まった順番で新しい置き場と名前へ移す。

## 2. 入力

- specdojo 0.15.0 の移行のお知らせ `notice:records-migration-0-15` から起票した（この印で同じお知らせを 2 回は起票しない）

## 3. 完了条件

- `--dry-run` の結果（段ごとの `moves`・`updates`・`missing`・`skipped` の件数）を個票の対応結果に書いてから移す。
- 移した結果を commit する。
- もう一度 `--dry-run` を流すと、どの段も `moves` と `updates` が空になり、`deferred` の段も無い。
- `npx specdojo exec validate --project prj-0001 --records-only` が通る。
- `npx specdojo build --only dashboard --project prj-0001` で実行記録の一覧に移した記録が出る。
- 移せない記録（plan・result の片方または両方が欠けた組と evidence だけの組は `missing`、形の分からない記録は `skipped`）は元の置き場に残る。残ったものは個票の対応結果に理由を書いて残すか、手で片付ける。

## 4. 作業内容

| No  | 作業                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | 担当                  | 状態 | メモ                           |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | ---- | ------------------------------ |
| 1   | 同じ project を扱う全員（人・CI・別の clone）の specdojo CLI を 0.15.0 以上にそろえる。古い CLI は移した後の記録を `exec validate --records-only` で名前の違反として扱う。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | specdojo-orchestrator | done | CLI・CI・worktree とも 0.15.0  |
| 2   | 対象 project の `exec run`・`exec queue` を止め、`git worktree list` で残る exec worktree（`exec/` のブランチ）を `exec worktree remove` で片付ける。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | specdojo-orchestrator | done | run・queue・exec worktree なし |
| 3   | `node node_modules/specdojo/dist/migrations/migrate-records.js --project prj-0001 --dry-run` を流し、段ごとの `moves`・`updates`・`missing`・`skipped` を確かめる。段は run-records → run-dirs → item-named-runs → events → record-layout → trial-records の順で、後の段は今の作業ツリーで見積もるため、前の段が移すと件数が変わる。                                                                                                                                                                                                                                                                                                                                                           | specdojo-orchestrator | done | 結果は対応結果                 |
| 4   | `--dry-run` を外して同じコマンドを流す。各段を移して stage まで行い、commit はしない。ある段が失敗したら、出力の `failed` と標準エラー出力に止まった段と理由が出る。原因を片付けて同じコマンドを流し直す（移し終えた段は何もしない）。                                                                                                                                                                                                                                                                                                                                                                                                                                                         | specdojo-orchestrator | done | run-dirs で 1 組               |
| 5   | `git status --porcelain` で 2 文字目が空白でない状態が残っていないことを確かめ、commit する。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | specdojo-orchestrator | done | commit 35e7811d                |
| 6   | exec-events の専用ブランチ（`sync` か `register_sync`）が有効な project では、統合ブランチで流すと events の段は移さずに `deferred` として手順を示す（統合ブランチで event を移すと `register-branch-guard` が commit を止めるため）。統合ブランチで他の段を commit した後、専用ブランチの worktree（無ければ `npx specdojo register branch-refresh --project prj-0001 --sync exec-events` で用意する）で exec run を止めたまま同じ入口を流す。そこでは events の段だけが移して stage する。その worktree で commit して `npx specdojo register branch-push --project prj-0001 --sync exec-events` で送り、統合ブランチで `npx specdojo register branch-merge --project prj-0001` で取り込む。 | specdojo-orchestrator | done | events の段は移すもの無し      |

## 5. 対応結果

移す前の `--dry-run`（2026-12-09、CLI 0.15.0、`node_modules/specdojo` は specdojo-cli への link。入口は symlink を通すと何もしないため実体のパスで流した。PJR-30W3）:

| 段              | moves | updates | missing | skipped | メモ                                          |
| --------------- | ----- | ------- | ------- | ------- | --------------------------------------------- |
| run-records     | 0     | 0       | 0       | 0       | -                                             |
| run-dirs        | 1     | 3       | 0       | 0       | 専用ブランチのファイル 1 件は旧参照のまま読む |
| item-named-runs | 0     | 0       | 0       | 0       | -                                             |
| events          | 0     | 0       | 0       | 0       | -                                             |
| record-layout   | 0     | 0       | 0       | 0       | -                                             |
| trial-records   | 0     | 0       | 0       | 0       | -                                             |

- run-dirs の移動: `execution/runs/schedule/T-KATA-WAVE-6-PROJECT-pm-change-request-log-sample-060/` の下の `T-KATA-WAVE-6-PROJECT-pm-change-request-log-sample-060-20261123T081023Z-4402b1f0` を `20261123T081023Z-4402b1f0` へ。
- 書き換え: `execution/generated/exec-records.md` と、移す組の `plan.md`・`result.md`。
- 実行中の run・queue は無く、exec worktree も残っていない（`git worktree list` は専用ブランチの worktree 2 件だけ）。

移した結果（2026-12-09）:

- `--dry-run` を外して流し、run-dirs の段で 1 組を移した。ほかの段は移すものが無く、`failed` も出なかった。`exec-records.md` は git 管理外の生成物のため commit に含まれない。
- 移した結果を develop へ commit した（`chore(exec): 実行記録を 0.15.0 の置き場と名前へ移す`）。
- もう一度 `--dry-run` を流すと、どの段も `moves`・`updates` が空で、`deferred` の段も無かった。events の段は移すものが無かったため、exec-events の専用ブランチでの作業（作業内容の 6）は要らなかった。
- `npx specdojo exec validate --project prj-0001 --records-only` は `OK: run record layout validation passed` で通った。
- `npx specdojo build --only dashboard --project prj-0001` の後、`execution/generated/exec-records.md` に移した組の plan・result が新しいパス（`.../20261123T081023Z-4402b1f0/plan.md`）で出ている。
- `missing`・`skipped` は 0 件で、元の置き場に残した記録は無い。
- 作業内容の 1: この環境の CLI は 0.15.0（specdojo-cli への link）、CI と task worktree は package-lock の 0.15.0 を `npm ci` で入れるため、すべて 0.15.0 以上にそろっている。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
