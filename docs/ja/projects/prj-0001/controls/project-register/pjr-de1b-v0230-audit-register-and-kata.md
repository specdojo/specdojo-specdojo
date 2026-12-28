---
specdojo:
  id: prj-0001:pjr-de1b-v0230-audit-register-and-kata
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-28T12:12:34Z"
  due_on: "2026-12-29"
  block_reason: "agent exited with non-zero code: parent validation failed: cli:test-integration"
  derived_from:
    - PJR-YWP2
---

# PJR-DE1B 0.23.0 の実装を監査する（登録簿・型・そのほかのコマンド）

## 1. 概要

0.22.3 から 0.23.0 の統合ブランチまでの差分のうち、登録簿・型・採点・そのほかのコマンドを読み、公開の前に直すことを挙げる。

## 2. 入力

- 対象は specdojo-cli の `v0.22.3` から `feature/next-0230` までの差分のうち、`src/` の `exec/`・`git/`・`shared/` を除く全体と、`tools/`・`packages/`、そのテスト
- 0.22.3 の直しがまだ入っていないことによる差は、指摘に数えない
- 各項目の目的は、差分の commit の `Refs:` にある登録簿の個票で確かめる

## 3. 完了条件

- 差分を読み、誤動作・データの消失・後方互換の崩れ・日英の表示の食い違い・複数の変更の組み合わせで起きる問題を、重さ・場所・再現の筋道・直し方の案の表で書いてある。読まなかった範囲を書いてある
- 利用者が何もしなくても変わる動きを一覧にし、変更履歴の「移行の注意」に要るものを示してある
- 指摘ごとに、該当のコードを読み直して実際に起きるかを確かめてある。確かめられないものは、確かめていないと書いてある
- 直しは行わず、変えるのはこの個票だけ。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
