---
specdojo:
  id: prj-0001:pjr-esd2-register-update-commit-subject
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T05:26:32Z"
  due_on: "2026-12-30"
  block_reason: "parent validation failed: cli:lint-md-changed, cli:lint-fm-changed, cli:test-integration (timed out after 600s (stage: test:integration))"
---

# PJR-ESD2 登録簿の update の題名に、変えた章と欄の名前を入れる

## 1. 概要

同じ項目を続けて直すと「update ＋項目の題」の同じ題名の commit が並び、何を変えたのかがわからない。

## 2. 入力

- 利用者の指摘（2026-12-28）
- 複数の章を 1 件の commit で直す機能は、PJR-1QEZ で入れた。この項目では、既定の題名だけを直す
- 入れる版は 0.23.0

## 3. 完了条件

- `register update --commit` の既定の題名から、変えた章（完了条件・作業内容・対応結果など）と欄（優先度・担当・期限・依存など）がわかる。例は「完了条件・作業内容を更新: ＋項目の題」
- 変えたものが多いときの省き方と、題名の長さの上限が、今ある題名の切り詰めの決まりに合っている。項目の題が切れても、変えたものの名前は残る
- 題名の言語が `output_locale` に従う。`--batch` と専用ブランチの設定でも同じになる
- 前の形の題名を読み取る処理（履歴・ログ・統合済みの判定など）が、前の形と新しい形の両方で動く。`-m` で渡した題名はそのまま使う
- 場合分けをテストで確かめてある。リファレンス（日本語と英語）を直し、英語版の翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
