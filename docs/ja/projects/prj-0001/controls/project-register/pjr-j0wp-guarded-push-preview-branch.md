---
specdojo:
  id: prj-0001:pjr-j0wp-guarded-push-preview-branch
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
  registered_at: "2026-12-09T22:29:24Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-S3PZ
---

# PJR-J0WP guarded-push でプロダクトの統合ブランチを開発中の版の公開ブランチへ送れるようにする

## 1. 概要

文書サイトの開発中の版（/next/）を出すため、specdojo-cli の develop を site/next へ送る操作を、オーケストレーターが guarded-push で行えるようにする。設定で宣言した公開用のブランチへ、統合ブランチの先端を fast-forward だけで送る。規則（CLAUDE.md）と運用メモの範囲の更新はオーケストレーターが行う

## 2. 入力

- 利用者の判断（2026-12-10）: 案 A を採る。site/next の push は危険性が低く、オーケストレーターが guarded-push で行えるようにする。送るたびに範囲を示して承認を取る点は今と同じ
- site/next は cli の deploy.yml が /next/ として公開する開発中の版で、検索エンジンに載せない。github-pages の environment は `v*` のタグと site/next だけに公開を許している
- 今の guarded-push は、ローカルと同じ名前のリモートのブランチへ送り、範囲は統合ブランチ・feature/`<project-id>`/`<topic>`・プロダクトの feature/`<topic>`・hotfix/`<topic>`。main・タグ・`release/*`・`exec/*` は送らない（cli:src/git/guarded-push.ts）
- stable（タグ・main）と npm の公開は、引き続き利用者が行う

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
