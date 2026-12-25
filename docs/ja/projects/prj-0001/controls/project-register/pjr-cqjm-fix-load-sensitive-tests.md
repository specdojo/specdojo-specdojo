---
specdojo:
  id: prj-0001:pjr-cqjm-fix-load-sensitive-tests
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-25T15:30:03Z"
  due_on: "2027-01-05"
  block_reason: executor rate limit reached
  derived_from:
    - PJR-NGHM
  commit_type: test
  commit_scope: ci
---

# PJR-CQJM 負荷や順番に左右されるテストを直す

## 1. 概要

全件のテストが、並行の負荷で時々落ちる原因を直す

## 2. 入力

- indie が 2026-12-26 の就寝前に、朝までの自律的な作業と claude の枠の活用を依頼した
- indie が 2026-12-26 の就寝前に「もっとできるのでは？」と述べ、朝までの作業を足した

## 3. 完了条件

- 負荷が高いときに落ちたことのあるテスト（`tests/src/register/sync-branches.integration.test.ts` の branch-check など）と、時刻・順番・残った状態に左右されるテストを探し、原因を書いてある。
- 待ち時間の延長や再試行で隠さず、原因を直す。製品の不具合が原因のときは、`src` を直さずに再現の手順を対応結果に書く。
- 直したテストは、ほかのテストと同時に流しても 5 回続けて通る。確かめている内容を弱めない。
- 特に遅いテストの上位と、短くする案を対応結果に書く（変更はしない）。
- `CHANGELOG.md` と保護された設定は変えない。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-nghm-release-0-21-0]]
