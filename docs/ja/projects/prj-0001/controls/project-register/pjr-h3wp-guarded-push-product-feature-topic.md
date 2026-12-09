---
specdojo:
  id: prj-0001:pjr-h3wp-guarded-push-product-feature-topic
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

- `guarded-push` は、プロダクトリポジトリ（`--repo <name>`）に限って `feature/<topic>` を受け付ける。`feature/<project-id>/<topic>` も互換のため受け付け続ける。project リポジトリでは今までどおり `feature/<project-id>/<topic>` だけを受け付ける。
- `<topic>` の形（空でない・`/` を含んでよいか・使える文字）は executor が既存の `hotfix/<topic>` の扱いに合わせて決め、理由を個票の対応結果に書く。
- 統合ブランチ・`main`・`release/*`・`exec/*`・タグを送らない、早送りの push だけ、`--dry-run` で範囲と件数を示す、という今の安全の検査は変えない。
- 単体テストで、プロダクトリポジトリの `feature/<topic>` が通ること、project リポジトリの `feature/<topic>` が止まること、`feature/` だけや `main` などが今までどおり止まることを確かめる。
- コマンドリファレンスの `guarded-push` の説明を新しい範囲に合わせる。
- 保護された設定・規範の文書（specdojo-specdojo と specdojo-cli の CLAUDE.md・オーケストレーターの定義・運用メモの push の範囲）は executor が書き換えず、直す文面の案を個票の対応結果と報告の `handoff` に書く。反映は利用者の承認のもとオーケストレーターが feature ブランチで行う。
- 型検査・lint・単体テストを作業の中で流し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作って区分と行の文案を書く（prj-0001 の運用メモの決まり）。
- 統合の後、オーケストレーターが dist を作り直し、`npx specdojo guarded-push --project prj-0001 --repo cli --dry-run` を `feature/<topic>` のブランチで流して範囲の検査を通ることを確かめる（push は利用者の承認を得てから）。

## 4. 作業内容

| No  | 作業                                                                           | 担当                  | 状態 | メモ |
| --- | ------------------------------------------------------------------------------ | --------------------- | ---- | ---- |
| 1   | `guarded-push` の範囲の検査に、プロダクトリポジトリの `feature/<topic>` を足す | executor              | open | -    |
| 2   | 単体テストとコマンドリファレンスを直す                                         | executor              | open | -    |
| 3   | 保護された設定・規範の文書の push の範囲の文面の案を書く                       | executor              | open | -    |
| 4   | 統合の後に `guarded-push --dry-run` で範囲の検査を確かめる                     | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
