---
specdojo:
  id: prj-0001:pjr-x7rf-resume-restores-removed-fields
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-31T11:49:26Z"
  block_reason: "agent exited with non-zero code: agent-git-state-write: Git state changes detected; fields=cli:hooks; agent must leave commits and repository configuration changes to the parent runner"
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

次を満たしたら完了とする。

- 先に、欄が戻ることをテストで再現している。再現しない欄は、その理由を対応結果に書く。
- 統合先で外した欄（省ける欄のすべて。`depends_on`・`autopilot`・`commit_type`・`due_on` など）が、再開・統合の後も外れたままになる。統合先で変えた値も、今までどおり統合先の値になる。
- executor が本文に書いた対応結果は、今までどおり残る。
- 欄を後から足したときに同じ漏れが起きないよう、欄の一覧から機械的に決まる形にするか、漏れを見つけるテストを足す。
- 新しい機能は足さない。変えるのは、この不具合に要る範囲だけにする。
- 全件のテストと lint は親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。リポジトリ全体を調べる history-links の検査は流さない。
- 保護された設定と `CHANGELOG.md` は変えず、文案を個票の対応結果に書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
