---
specdojo:
  id: prj-0001:pjr-h3wp-guarded-push-product-feature-topic
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-08T23:15:05Z"
  due_on: "2026-12-17"
---

# PJR-H3WP guarded-push でプロダクトリポジトリの feature/`<topic>` を送れるようにする

## 1. 概要

`guarded-push` は、プロダクトリポジトリの feature ブランチとして `feature/<project-id>/<topic>` だけを受け付ける。公開 OSS のプロダクトリポジトリ（specdojo-cli・specdojo-vscode）では `feature/<topic>` が一般的で、`hotfix/<topic>` も project を含まないため、プロダクトリポジトリに限り `feature/<topic>` も受け付ける。project リポジトリはいまのまま。push の安全の要（統合ブランチ以外の main・release・タグを送らない、早送りだけ、dry-run と承認）は変えない。

## 2. 入力

- 現状: src/git/guarded-push.ts の assertBranchShape は統合ブランチ・feature/`<project-id>`/`<topic>`・プロダクトリポジトリの hotfix/`<topic>` だけを受け付ける
- 利用者の方針（2026-12-09、案 B）: プロダクトリポジトリでは feature/`<topic>` も送れるようにする。feature/`<project-id>`/`<topic>` も互換のため受け付け続ける。project リポジトリ（specdojo-specdojo）はいまのまま feature/`<project-id>`/`<topic>` とする
- main・release・タグを送らない、早送りの push だけ、送るたびに dry-run と承認、という安全の要は変えない
- push の範囲を書いた CLAUDE.md・オーケストレーターの定義・運用メモは保護された設定または規範の文書のため、文面を利用者に示して承認を得て specdojo-specdojo の feature ブランチで反映する
- PJR-D209 は specdojo-cli の feature/worktree-inherit-npm-link を統合先にして進める。その push はこの項目の後に行う

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
