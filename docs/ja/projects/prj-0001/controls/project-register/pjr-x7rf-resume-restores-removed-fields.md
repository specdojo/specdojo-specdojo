---
specdojo:
  id: prj-0001:pjr-x7rf-resume-restores-removed-fields
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-31T11:49:26Z"
---

# PJR-X7RF 止まった実行を再開すると、外した欄が個票に戻る

## 1. 課題内容

実行が止まっている間に depends_on や autopilot などの欄を外しても、再開と統合で worktree の古い個票の値が戻る。外した許可や先行の項目が復活する

## 2. 入力

- 0.23.4 に入れる。土台は v0.23.3 の hotfix/0.23.4
- 2026-12-31 に cli の src/exec/run/register-state.ts の overlayRegisterTicketLifecycle を読んで見つけた。`read_only` だけは PJR-65DF で直してある。ほかの欄は動かして確かめていない

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
