---
specdojo:
  id: prj-0001:pjr-hpf7-register-commit-failure-leaves-dirty-worktree
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-21T13:15:08Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-2SHA
---

# PJR-HPF7 register の commit が hook で失敗すると、書きかけが残ってほかの記帳と run を止める

## 1. 課題内容

commit の失敗の後に sync の専用 worktree へ変更が残り、別の項目の記帳と exec run の始めの記帳が失敗し続ける

## 2. 入力

- 観測（2026-12-21）: PJR-2SHA の update が markdownlint の MD034 で失敗し、個票と event の変更が残った。その後の PJR-ANGJ の update と PJR-C4KY の run の始めの記帳が「Register worktree has uncommitted changes」で止まった。オーケストレーターが手で直して commit し、`register branch-push` で送って戻した
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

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
