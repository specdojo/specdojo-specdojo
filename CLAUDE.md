# Agent Instructions

## Language

- 回答は原則として日本語で行う。

## Project Policy

- 変更前に関連する設計書を確認する。
- タスクに関係しない変更を行わない。
- 対話型オーケストレーターは、作業の前に、扱う project の運用メモの場所を `npx specdojo where playbook --project <project-id>` で引き、ファイルがあれば読む。
- `main` には共通の設定だけを置く。共通の設定は `main` から切ったブランチで直し、各 project の `develop` へ取り込む。project の `develop` を `main` へ取り込まない（project の文書が `main` に入り、ほかの project へ広がるため）。

## Safety

- 認証情報、秘密鍵、`.env`、`secrets/` を読み込まない。
- 破壊的変更や `git push` を行わない。push は、対話型オーケストレーターに限り `npx specdojo guarded-push --project <project-id>` で行う。`project/<project-id>/develop` と `feature/<project-id>/*` の範囲で（プロダクトリポジトリを `--repo <name>` で送るときは、その統合ブランチ・`feature/<project-id>/*`・`feature/<topic>`・`release/<topic>`・`hotfix/<topic>`、および設定で宣言した公開用のブランチ（`repos[].preview_branch`、統合ブランチの先端を fast-forward で送る）の範囲で）、先に `npx specdojo push-range`（読み取りだけなので承認は要らない）で送るブランチ・remote・commit の範囲と件数を示し、送るたびに利用者の承認を得る。直接の `git push`、main・タグ・履歴を書き換える push は行わない。executor・reporter はこの入口も使わない。登録簿などの同期専用ブランチへの push は、specdojo のコマンド（`register ... --commit`・`exec run`・`register branch-push`）に任せる。
