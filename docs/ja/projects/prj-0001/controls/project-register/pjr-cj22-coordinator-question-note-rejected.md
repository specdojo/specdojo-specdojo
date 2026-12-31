---
specdojo:
  id: prj-0001:pjr-cj22-coordinator-question-note-rejected
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-31T09:13:27Z"
  completed_at: "2026-12-31T12:01:20Z"
  conclusion: 統括が統括の project に question と note を起票できるようにし、skill から実在しない設定名を外した
  derived_from:
    - PJR-7JPW
---

# PJR-CJ22 統括オーケストレーターが、skill の手順どおりに question と note を起票できない

## 1. 課題内容

統括の skill は、困ったときに question を、翌朝の要約に note を統括の project へ起票するよう求めるが、CLI がどちらも拒否する。統括が止まったときに、利用者へ知らせられない

## 2. 入力

- 2026-12-31 に一時のリポジトリで確かめた: Register actor "coordinator-orchestrator" is not allowed to run "add" for type "question"（note も同じ）
- 許す種類は cli の src/shared/specdojo-members.ts の `RESERVED_ACTOR_PERMISSIONS` にある。設計ガイドの表も epic・decision・todo だけを挙げている
- 0.24.0 に入れる。PJR-C3GF（統括の 1 日分を通す）の前に直す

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

- 統括の project で、`coordinator-orchestrator` が `question` と `note` を起票できる。close・reject・defer と計画の承認は、今までどおり拒否する。
- 統括の設計ガイドの「予約名 `coordinator-orchestrator` の扱い」の表が、日英とも実装と合っている。
- skill の本文が、設定に無い `daily_issues` と `max_derivation_depth` を、設定のキーのように書いていない。
- 許す種類と許さない操作の、両方の単体テストがある。

- skill など保護された設定は executor が変えない。変更が要るときは、文案を個票の対応結果と報告の `handoff` に書く。
- `CHANGELOG.md` は変えず、個票の対応結果に区分と文案を書く。
- 全件のテストは親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。

## 5. 対応結果

- 統括の project で `question`・`note` の `add` を許可し、両種類の通常の `update` と、close・reject・defer などの拒否を維持した。計画承認は人に限定する既存の検査を維持した。
- 日英の設計ガイドと register リファレンスを実装に合わせ、許可・拒否の単体テストを更新した。全件検証は親 runner が行う。
- 保護された skill は変更していない。`templates/coordinator/skills/coordinator-orchestrator/SKILL.md` の上限の行を、統括オーケストレーターが次の文案に差し替える必要がある: 「上限: 1 日の autopilot の付与は `coordinator.limits.daily_autopilot`（既定 10）まで。起票は 1 日 10 件、`derived_from` の連鎖は 2 段を運用上の目安とする。迷ったら少なめに選ぶ。」設定に存在しないキーとして記述しないため。

### CHANGELOG に書く事項

- Fixed: 統括オーケストレーターが統括の project に question と note を起票できない問題を修正。

### 統合の後の確かめ（2026-12-31）

- 一時フォルダの統括の project で、`coordinator-orchestrator` が question と note を起票できた。issue の起票と、close・reject・defer は拒否された。
- `specdojo-cli` の手元の `develop` に取り込んだ。skill の文案の反映は、利用者の承認を待つ。

- 2026-12-31 に indie の承認を得て、skill の上限の文を反映し、`develop` に取り込んだ。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
