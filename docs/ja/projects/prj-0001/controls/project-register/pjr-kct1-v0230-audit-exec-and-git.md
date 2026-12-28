---
specdojo:
  id: prj-0001:pjr-kct1-v0230-audit-exec-and-git
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-28T12:12:27Z"
  due_on: "2026-12-29"
  derived_from:
    - PJR-YWP2
---

# PJR-KCT1 0.23.0 の実装を監査する（agent の実行・Git・push）

## 1. 概要

0.22.3 から 0.23.0 の統合ブランチまでの差分のうち、agent の実行・Git・push・共有の処理を読み、公開の前に直すことを挙げる。

## 2. 入力

- 対象は specdojo-cli の `v0.22.3` から `feature/next-0230` までの差分のうち、`src/exec/`・`src/git/`・`src/shared/`・`templates/` と、そのテスト
- 0.22.3 の直し（PJR-Q1TN・PJR-VSDW）は、まだ `feature/next-0230` に入っていない。入れていないことによる差は指摘に数えず、取り込むときに衝突や打ち消しが起きる箇所を挙げる
- 各項目の目的は、差分の commit の `Refs:` にある登録簿の個票で確かめる

## 3. 完了条件

- 差分を読み、誤動作・データの消失・守りの後退・後方互換の崩れ・複数の変更の組み合わせで起きる問題を、重さ・場所・再現の筋道・直し方の案の表で書いてある。読まなかった範囲を書いてある
- 指摘ごとに、該当のコードを読み直して実際に起きるかを確かめてある。確かめられないものは、確かめていないと書いてある
- 0.22.3 を取り込むときに気をつける箇所を挙げてある
- 直しは行わず、変えるのはこの個票だけ。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
