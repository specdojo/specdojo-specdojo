---
specdojo:
  id: prj-0001:pjr-2ae7-change-scope-ignore-branch-names
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T15:20:13Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-KCT1
---

# PJR-2AE7 個票に書いたブランチ名を、変更する場所のパスとして読まない

## 1. 概要

完了条件などに逆引用符で書いた feature/next-0230 がパスと読まれ、同じ名前を書いた項目どうしが「対象が重なる」として始まらない

## 2. 入力

- 2026-12-28、PJR-KCT1 が `[scope] PJR-KCT1 blocked by unintegrated PJR-DE1B: project:feature/next-0230 <> project:feature/next-0230` で始まらなかった
- 重なりの判定は `cli:src/exec/run/change-scope.ts`

## 3. 完了条件

- リポジトリに実在する枝の名前（手元と追跡中のリモート）と一致する語は、変更する場所に数えない。同じ名前のパスが実在するときは、今までどおり場所として数える
- 枝でもパスでもない語の扱いは変えない
- 上の場合分けのテストがある。ガイドの説明に影響があれば日英で直し、翻訳元のハッシュを更新してある
- 対応結果に「CHANGELOG に書く事項」がある。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ |
| --- | ---------------------------------- | ---- | ---- | ---- |
| 1   | 場所の読み取りを直し、テストを書く | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
