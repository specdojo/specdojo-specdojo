---
specdojo:
  id: prj-0002:pjr-mcwt-report-settings-deny-sync
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: open
  priority: low
  owner: specdojo-orchestrator
  registered_at: "2026-12-20T06:54:30Z"
  derived_from:
    - prj-0001:PJR-DYYZ
---

# PJR-MCWT reporter の共有の設定に git push と gh の禁止が入ったので取り込む

## 1. 概要

prj-0001 が PJR-DYYZ の決定に従い、共有の .specdojo/claude/settings.report.json に 0.19.0 の原本の git push・gh の禁止を足して project/prj-0001/develop に取り込んだ（push はまだ）。main 経由で届いたら、配ったファイルの差から外れたことを確かめる

## 2. 入力

- prj-0001 の PJR-DYYZ（indie が案 A を決定、2026-12-20）。変更は feature/prj-0001/report-settings-deny を project/prj-0001/develop に --no-ff で取り込んだ commit 4942bedd2。
- 担当と期限は prj-0002 の側で決める。
- 仕分け（2026-12-20、specdojo-orchestrator）: 理由: 着手する。prj-0002 のブランチは main 経由で受け取らないため、prj-0001 の develop の版を写して取り込む（indie の承認、2026-12-20）

## 3. 完了条件

- prj-0002 の `.specdojo/claude/settings.report.json` が、prj-0001 の develop の版（4942bedd2 の時点）と一致する。0.19.0 の原本の `git push`・`gh` の禁止 9 行が入っている。
- `npx specdojo update --files-only --dry-run` で、この 1 件に残る 0.19.0 の原本との違いが、prj-0001 独自の 2 点（`npx specdojo guarded-push` の禁止と空の `allow`）だけになる。
- 変更は `feature/prj-0002/report-settings-deny` で commit し、prj-0002 の develop へ `--no-ff` で取り込まれている。

## 4. 作業内容

| No  | 作業                                         | 担当                  | 状態 | メモ      |
| --- | -------------------------------------------- | --------------------- | ---- | --------- |
| 1   | prj-0001 の develop の版を写して commit する | specdojo-orchestrator | done | bfd76afce |
| 2   | 原本との違いを確かめ、develop へ取り込む     | specdojo-orchestrator | open | -         |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 依頼元: prj-0001:PJR-DYYZ
- 前の取り込み: 配ったファイルを 0.19.0 の原本に揃えた変更（9622bed79）
