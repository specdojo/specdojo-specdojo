---
specdojo:
  id: prj-0001:pjr-vkds-release-branch
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T08:56:41Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-27T11:53:09Z"
  conclusion: 公開の準備を release/`<版>` で行い、その間も develop の変更を続けられるようにした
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

| No  | 作業                                           | 担当 | 状態 | メモ                                                                                                        |
| --- | ---------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------------------------- |
| 1   | 公開の道具と送信の範囲を直し、テストを足す     | DEV  | done | `publish.mjs` と `guarded-push` を直し、変えた範囲のテスト 312 件が通った                                   |
| 2   | 標準・ガイド・手順（日英）を直す               | DEV  | done | 標準・ガイド・コマンドリファレンス（日英）、`CONTRIBUTING.md`、データ辞書を直し、翻訳元のハッシュを更新した |
| 3   | 検査の設定・指示文・skill の案を対応結果に書く | DEV  | done | 「保護された設定の変更の案」に書いた                                                                        |
| 4   | 案を反映し、使い捨ての clone で流れを確かめる  | DEV  | done | オーケストレーターが行う。保護された設定の反映と実物の push を伴うため、executor は行えない                 |

## 5. 対応結果

### 5.1. 実施内容

- 公開の道具 `cli:tools/release/publish.mjs` の `resolveDevelopBranch` が、`--version` と同じ版の `release/<版>` を指定なしで受け付ける。版の違う `release/*` と、版の形でない名前は、受け付けるブランチの一覧を示して止まる。`develop`・`project/<id>/develop`・`hotfix/<版>` の扱いは変えていない。使い方の表示（`--help`）にも足した。
- `specdojo guarded-push --repo <name>` と `push-range --repo <name>` が、プロダクトリポジトリの `release/<topic>` を送る（`cli:src/git/guarded-push.ts` の `isOrdinaryBranch`）。プロジェクトリポジトリの `release/*`、`main`、タグ、fast-forward でない送信は今までどおり断る。`release/`（下が空）は範囲の外として、refspec の記号を含む名前と Git が受け付けない名前（`release/a..b` など）は不正な名前として断る。
- `repos[].preview_branch` に `release/*` を使えない決まり（`cli:src/shared/preview-branch.ts` の予約の一覧、設定の schema）は変えていない。コメントだけ実態に合わせた。
- Git ブランチ運用標準（日英）の「マイナーとパッチのリリースのブランチ」に、`release/<版>` と `hotfix/<版>` の使い分けを 1 つの表で書き、切る時点・切る元・入れてよい変更・公開の前の不具合の直し方・公開の後の `main` から `develop` への merge・削除・途中で `develop` へ取り込む場合の扱いを書いた。「ブランチの種類と命名」「別リポジトリ構成のブランチ」「分岐・統合の規範」「developからmainへの昇格方式」「対話型オーケストレーターの push の範囲」「ブランチの完了・削除」「禁止事項」も合わせた。
- ブランチワークフローガイドとコマンドリファレンス（オーケストレーター向け）の日英、`cli:CONTRIBUTING.md`（日本語だけの文書）の、送れるブランチとリリースの手順を合わせた。`CONTRIBUTING.md` には節「公開の準備中も develop の変更を続ける」を足し、後ろの節の番号を 1 つずつ送った。
- 英訳 3 件の `translated_from.source_hash` を、整形後の原文の SHA-256 に更新した。
- データ辞書 `cli:docs/ja/product/010-business-specs/020-data-model/bdd-worktree-branch.yaml` の「ブランチ種類」に `release` を足し、push してよい範囲と「対象 project」の説明を合わせた。
- `CHANGELOG.md`・`package.json`・`.github/workflows/`・指示文の正本と写し・`templates/`・`CLAUDE.md`・`AGENTS.md`・`.github/copilot-instructions.md`・skill `prj-0001-release` は変えていない。

### 5.2. 変更ファイル

- `cli:tools/release/publish.mjs`
- `cli:src/git/guarded-push.ts`
- `cli:src/commands/guarded-push.ts`
- `cli:src/shared/preview-branch.ts`（コメントだけ）
- `cli:tests/tools/release-publish.test.ts`
- `cli:tests/src/git/guarded-push.test.ts`
- `cli:tests/src/git/guarded-push.integration.test.ts`
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`、`cli:docs/en/specdojo/standards/git-branching-standard.md`
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`、`cli:docs/en/specdojo/guides/branch-workflow-guide.md`
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`、`cli:docs/en/specdojo/references/command-reference-orchestrator.md`
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-worktree-branch.yaml`
- `cli:CONTRIBUTING.md`

### 5.3. 検証

- 変えた範囲のテスト（`guarded-push` の単体と統合、`release-publish`、`specdojo-config-repos`）: 4 ファイル 312 件が通った。
- 翻訳の構造と古さのテスト（`translation-structure`、`translation-staleness`）: 2 ファイル 24 件が通った。
- `npm run typecheck`（cli）: 通った。
- データ辞書の schema 検査（`validate:schema:file`）: valid。
- `index stale-translations --strict` と markdownlint は、executor の sandbox で起動の承認が要り、流せなかった。英訳 3 件の `source_hash` が原文の `sha256sum` と一致することは確かめた。オーケストレーターが `index stale-translations --strict` を流して 0 件を確かめる。Markdown と TypeScript の lint、全件のテストは親の検証で確かめる。

### 5.4. 保護された設定の変更の案

executor は次を変えていない。反映はオーケストレーターが行う。

`cli:.github/workflows/ci.yml` の 5〜6 行目:

```yaml
# 前
# hotfix は main から切るパッチのリリース用のブランチ（PJR-VKB5）。
branches: [develop, main, "hotfix/*"]
# 後
# hotfix は main から切るパッチのリリース用のブランチ（PJR-VKB5）。
# release は develop から切る公開の準備用のブランチ（PJR-VKDS）。
branches: [develop, main, "release/*", "hotfix/*"]
```

`cli:.github/workflows/onboarding.yml` の 5 行目:

```yaml
# 前
branches: [develop, "project/*/develop", "hotfix/*"]
# 後
branches: [develop, "project/*/develop", "release/*", "hotfix/*"]
```

`ci` の `pull_request` の `branches`（`[develop, main]`）は変えない。`release/<版>` から `main` への PR は今の設定で動く。

オーケストレーターの指示文の正本 `cli:.agents/specdojo-orchestrator.agent.md` の 43 行目（写しと `templates/` は正本から作り直す）:

```text
前: …そのリポジトリではその統合ブランチ・`feature/<project-id>/*`・`feature/<topic>`・`hotfix/<topic>` で、fast-forward に限る。
後: …そのリポジトリではその統合ブランチ・`feature/<project-id>/*`・`feature/<topic>`・`release/<topic>`・`hotfix/<topic>` で、fast-forward に限る。
```

プロジェクトリポジトリの `CLAUDE.md` と `AGENTS.md` の 16 行目（同じ文）:

```text
前: …その統合ブランチ・`feature/<project-id>/*`・`feature/<topic>`・`hotfix/<topic>`、および設定で宣言した公開用のブランチ…
後: …その統合ブランチ・`feature/<project-id>/*`・`feature/<topic>`・`release/<topic>`・`hotfix/<topic>`、および設定で宣言した公開用のブランチ…
```

プロジェクトリポジトリの `.github/copilot-instructions.md` の 19 行目:

```text
前: …its integration branch, `feature/<project-id>/*`, single-segment `feature/<topic>` and `hotfix/<topic>`, and the preview branch…
後: …its integration branch, `feature/<project-id>/*`, single-segment `feature/<topic>`, `release/<topic>` and `hotfix/<topic>`, and the preview branch…
```

`cli:CLAUDE.md` の 16 行目（`cli` 側に同じ文の `AGENTS.md` などがあれば同じに直す）:

```text
前: …`feature/<topic>`（`/` を含まない 1 段の名前）・`hotfix/<topic>` の範囲で、…
後: …`feature/<topic>`（`/` を含まない 1 段の名前）・`release/<topic>`・`hotfix/<topic>` の範囲で、…
```

skill `prj-0001-release`（`.agents/skills/prj-0001-release/SKILL.md`。`.claude/skills/` の写しも同じに直す）:

```text
前提の 1 つ目
前: …`tools/release/publish.mjs` は隣の `specdojo-cli`（統合ブランチ `develop`）で流す。
後: …`tools/release/publish.mjs` は隣の `specdojo-cli` で流す。公開の準備を始めるときに `develop` から `release/<版>` を切り、公開の前の直し・版の更新・CHANGELOG はそこへ入れる（使い分けは Git ブランチ運用標準の「マイナーとパッチのリリースのブランチ」）。`develop` の変更を止められるときは、今までどおり `develop` から出してよい。

前提の 2 つ目
前: `specdojo-cli` の `develop` を送るときは、`specdojo-specdojo` から `npx specdojo guarded-push --project prj-0001 --repo cli --dry-run` で範囲を示し、…
後: `specdojo-cli` の `develop` または `release/<版>` を送るときは、`specdojo-specdojo` から `npx specdojo push-range --project prj-0001 --repo cli --branch <ブランチ>` で範囲を示し、…

手順 6
前: feature ブランチ（`feature/prj-0001/release-v<版>`）で `npm version <版> --no-git-tag-version --ignore-scripts` と、手順 3 の節を commit する。
後: `specdojo-cli` の `develop` から `release/<版>` を切り、そこで `npm version <版> --no-git-tag-version --ignore-scripts` と、手順 3 の節を commit する。切った後に `develop` へ入れた変更は次の版に入る。

手順 9
前: feature ブランチを develop へ `--no-ff` で取り込み、PR の本文ファイル（…）を作って、`develop` の push（…）と、…
後: PR の本文ファイル（…）を作って、`release/<版>` の push（`npx specdojo push-range --project prj-0001 --repo cli --branch release/<版>` で範囲を示して承認後に `guarded-push` で送る）と、… 公開の前に見つかった不具合は `release/<版>` で直して送り直す。`develop` を `release/<版>` へ merge しない。

手順 10
前: 利用者が `develop` で、端末から次の 2 回に分けて流す。
後: 利用者が `release/<版>` で、端末から次の 2 回に分けて流す（`publish.mjs` は `--version` と同じ版の `release/<版>` を受け付ける）。

手順 11（文を足す）
後: 公開の後、`specdojo-cli` で `main` を `develop` へ merge して送り、利用者が `release/<版>` を消す（`guarded-push` は削除を受け付けない）。
```

### 5.5. CHANGELOG に書く事項

- 追加: `specdojo guarded-push --repo <name>` と `push-range --repo <name>` が、プロダクトリポジトリの `release/<topic>` を送れるようになった。マイナーの公開の準備を始めるときに `develop` から `release/<版>` を切ると、公開の候補を固めている間も `develop` で次の版の変更を続けられる。プロジェクトリポジトリの `release/*` は今までどおり送らない。`repos[].preview_branch` に `release/*` を宣言できないことも変わらない。
- 変更: Git ブランチ運用標準が `release/<版>` を使えるようにした。今までは `release/*` を切ることを禁止していた。入れてよい変更と `hotfix/<版>` との使い分けは、標準の「マイナーとパッチのリリースのブランチ」に書いた。常設することと、公開の後も残すことは引き続き禁止する。
- 移行の注意: なし（今までの `develop` からの公開はそのまま使える）。

### 5.6. 残課題・申し送り

- _ASSUMPTION_: `publish.mjs` の `--develop-branch <ブランチ>` を明示したときは、今までどおり現在のブランチと一致することだけを確かめ、版の違う `release/*` も通す。完了条件の「版の違う `release/*` は止める」は、指定なしの場合（`hotfix/<版>` と同じ扱い）として実装した。明示した場合も止めるなら、`resolveDevelopBranch` の `requested` の分岐に版の照合を足す。
- _ASSUMPTION_: `guarded-push` の `release/<topic>` は、`hotfix/<topic>` と同じく下の名前の形を版に限らない（`release/2027-q1` なども送れる）。版と一致させる確認は `publish.mjs` が行う。
- `release/<版>` の削除（`git push origin --delete`）は `guarded-push` の範囲の外のため、利用者が行う。
- 作業内容の 4（案の反映、使い捨ての clone での確認）と、`index stale-translations --strict` の実行はオーケストレーターが行う。

### 5.7. 案の反映と取り込み（2026-12-27、オーケストレーター）

0.22.0 の公開の後に、cli の `main` と `feature/release-branch` を手元の `develop`（`9d3f6bb`）へ取り込んだ。このリポジトリの `CLAUDE.md`・`AGENTS.md`・`.github/copilot-instructions.md`・skill `prj-0001-release` は `44ca5d257` で直し、手元の `develop` へ取り込んだ。

| 確かめたこと                                                       | 結果                                                                                           |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| 使い捨ての clone で、切る・直す・`main` へ入れる・`develop` へ戻す | 通った。切った後に `develop` へ入れた変更は `main` に混ざらない。版の違う `release/*` は止まる |
| プロジェクトリポジトリの `release/*` の送信                        | 断る                                                                                           |
| `npm run check:release`                                            | 合格。テスト 10,074 件（5 件は skip）                                                          |
| 翻訳と指示文の写し                                                 | 古い翻訳 0 件、写しは一致                                                                      |

全件の検査の 1 回目は 5 件が失敗した。2 件は 180 秒の時間切れで、オーケストレーターが残していたファイル検索で環境が遅くなっていた時間と重なる。検索が終わった後に同じ commit で流し直し、5 件とも通った。

GitHub で `release/<版>` の検査が動くことと、`publish.mjs` を実際の `release/<版>` で流すことは、0.23.0 の公開の準備で確かめる。

## 6. 関連ドキュメント

- [[specdojo:git-branching-standard|Git ブランチ運用標準]]
- [[specdojo:branch-workflow-guide|ブランチワークフローガイド]]
- [[specdojo:command-reference-orchestrator]]
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-worktree-branch.yaml`
- `cli:CONTRIBUTING.md`
