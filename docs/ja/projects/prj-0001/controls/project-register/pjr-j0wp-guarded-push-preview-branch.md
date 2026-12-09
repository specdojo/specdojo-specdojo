---
specdojo:
  id: prj-0001:pjr-j0wp-guarded-push-preview-branch
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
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

- プロダクトのリポジトリ（`--repo <name>`）で、設定で宣言した公開用のブランチ（例: `repos[].preview_branch`。キーの名前は設定の命名に合わせて決めてよい）へ、そのリポジトリの統合ブランチの先端を送れる。リモートの公開用のブランチが統合ブランチの祖先のときの fast-forward だけを許し、それ以外（巻き戻し・分岐・統合ブランチ以外を元にした送信）は送らずに止まる。
- 宣言していないブランチ、project のリポジトリ（`--repo` なし）、`main`・タグ・`release/*`・`exec/*` は、これまでどおり範囲の外として止まる。公開用のブランチを統合ブランチや `main` と同じ名前で宣言した設定は、設定の検査で止まる。
- `--dry-run` で、送る元（統合ブランチと commit）・送り先（remote と公開用のブランチ）・範囲・件数を表示する。`--expect` とライフサイクルのロックは、ほかの送信と同じく効く。
- ブランチの形の検査（refspec・オプションに見える入力の拒否）と、git の stderr を出さない扱いは変えない。
- 許す場合と止まる場合（未宣言・project のリポジトリ・fast-forward でない・統合ブランチ以外が元）をユニットテストで確かめている。
- `cli:docs/ja/specdojo/references/command-reference.md` の `guarded-push` と、`cli:docs/ja/specdojo/references/specdojo-config-reference.md` の新しいキーを書いている。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と、文書の検査が通る。
- specdojo-specdojo の設定（cli の `repos` に `site/next` を宣言する）・`CLAUDE.md`・運用メモの push の範囲は、executor が変えない。変えるべき文面の案を個票の対応結果に書く。反映はオーケストレーターが利用者の承認のもとで行う。

## 4. 作業内容

| No  | 作業                                                                             | 担当                  | 状態 | メモ                     |
| --- | -------------------------------------------------------------------------------- | --------------------- | ---- | ------------------------ |
| 1   | 公開用のブランチの設定のキーと、guarded-push の送り先の扱いを作る                | executor              | open | -                        |
| 2   | 許す場合と止まる場合のユニットテスト、コマンドと設定の文書を足す                 | executor              | open | -                        |
| 3   | 設定・CLAUDE.md・運用メモの案を対応結果に書く                                    | executor              | open | 保護された設定は変えない |
| 4   | cli の develop へ取り込み、設定・規則・運用メモを反映して `--dry-run` で確かめる | specdojo-orchestrator | open | 反映は利用者の承認の後   |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
