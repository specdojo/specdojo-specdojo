---
specdojo:
  id: prj-0001:pjr-vkds-release-branch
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
  registered_at: "2026-12-27T08:56:41Z"
  due_on: "2027-01-05"
  commit_type: feat
  commit_scope: release
---

# PJR-VKDS 公開の準備中も develop の改造を続けられるよう、release/`<版>` のブランチに対応する

## 1. 概要

マイナーの公開の準備を始めるときに `develop` から `release/<版>` を切り、公開の前の直しだけをそこへ入れる。公開の候補を固めている間も、`develop` で次の版の改造を続けられるようにする。GitHub の Windows と macOS の検査も、手元の検査と並べて早く流せる。

0.22.0 は今までの `develop` からの形で公開する。この項目の変更は 0.22.0 に含めず、`develop` への取り込みは公開の後に行う。次の版から使う。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- 公開の道具 `cli:tools/release/publish.mjs` が、`--version` と一致する `release/<版>` を、指定なしで PR の元として受け付ける。版の違う `release/*` は止める。`develop`・`project/<id>/develop`・`hotfix/<版>` の扱いは変えない。テストがある。
- `specdojo guarded-push --repo <name>` と `push-range` が、プロダクトリポジトリの `release/<topic>` を送信の範囲に入れる。プロジェクトリポジトリの `release/*`、`main`、タグ、履歴を書き換える送信は、今までどおり断る。`release/` の下が空の名前や不正な名前も断る。テストがある。
- `repos[].preview_branch` に `release/*` を使えない今の決まりは変えない。
- Git ブランチ運用標準の「マイナーとパッチのリリースのブランチ」（日英）に、次を書く。切る時点（公開の準備を始めるとき）、切る元（`develop`）、入れてよい変更（公開の前の不具合の直し・版の番号・変更履歴）、公開の前に見つかった不具合は `release/<版>` で直すこと、公開の後に `main` を `develop` へ merge すること、その後に消すこと、公開まで長引くときに途中で `develop` へ取り込む場合の扱い。`hotfix/<版>` との使い分けを 1 つの表で示す。
- 標準の「分岐・統合の規範」と、ブランチワークフローガイド・`CONTRIBUTING.md` の、送れるブランチとリリースの手順の説明が合う（日英）。翻訳元のハッシュを更新し、`index stale-translations --strict` で古い翻訳が 0 件である。
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-worktree-branch.yaml` に、送信の範囲かブランチの種類の一覧があれば合わせる。
- executor は次を変えない。直す案（変える行の前と後）を対応結果に書き、報告の `handoff` にも書く。反映は、利用者の承認（2026-12-27）によりオーケストレーターが行う。
  - `cli:.github/workflows/` の `ci` と `Onboarding`（`release/*` への push で動かす）
  - オーケストレーターの指示文の正本（`cli:.agents/specdojo-orchestrator.agent.md`）と、その写し・`templates/`
  - このリポジトリの `CLAUDE.md`・`AGENTS.md`・`.github/copilot-instructions.md`・skill `prj-0001-release`
- `CHANGELOG.md` と `package.json` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、文案を書く。
- 変えた範囲のテストと型検査を流す。全件のテストと lint は親の検証で確かめる。使い捨ての clone で流れを通す確認は、オーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                           | 担当 | 状態 | メモ                     |
| --- | ---------------------------------------------- | ---- | ---- | ------------------------ |
| 1   | 公開の道具と送信の範囲を直し、テストを足す     | DEV  | open | -                        |
| 2   | 標準・ガイド・手順（日英）を直す               | DEV  | open | -                        |
| 3   | 検査の設定・指示文・skill の案を対応結果に書く | DEV  | open | -                        |
| 4   | 案を反映し、使い捨ての clone で流れを確かめる  | DEV  | open | オーケストレーターが行う |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
