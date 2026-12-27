---
specdojo:
  id: prj-0001:xer-pjr-vkds-20261227t085910z-0dcd74d7
  type: exec-result
  task_id: PJR-VKDS
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-VKDS/20261227T085910Z-0dcd74d7/plan.md
  started_at: "2026-12-27T09:00:52.690Z"
  completed_at: "2026-12-27T09:18:21.551Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- release/&lt;版&gt; を publish.mjs と guarded-push・push-range（プロダクトリポジトリ）に対応させ、テストを足した。Git ブランチ運用標準・ブランチワークフローガイド・コマンドリファレンス（日英）、CONTRIBUTING.md、データ辞書を合わせ、英訳 3 件の翻訳元ハッシュを更新した。個票に対応結果、保護された設定の変更案、CHANGELOG の文案を書いた。保護された設定・CHANGELOG.md・package.json は変えていない。

## 2. 変更ファイル

- `cli:CONTRIBUTING.md`: 変更
- `cli:docs/en/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/en/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-worktree-branch.yaml`: 変更
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 変更
- `cli:src/commands/guarded-push.ts`: 変更
- `cli:src/git/guarded-push.ts`: 変更
- `cli:src/shared/preview-branch.ts`: 変更
- `cli:tests/src/git/guarded-push.integration.test.ts`: 変更
- `cli:tests/src/git/guarded-push.test.ts`: 変更
- `cli:tests/tools/release-publish.test.ts`: 変更
- `cli:tools/release/publish.mjs`: 変更

## 3. 申し送り

- 保護された設定の変更案（executor は未反映。前と後の全文は個票の「保護された設定の変更の案」）: (1) `cli:.github/workflows/ci.yml` 6 行目 `branches: [develop, main, "hotfix/*"]` → `branches: [develop, main, "release/*", "hotfix/*"]`（コメント「release は develop から切る公開の準備用のブランチ（PJR-VKDS）。」を足す）。(2) `cli:.github/workflows/onboarding.yml` 5 行目 `branches: [develop, "project/*/develop", "hotfix/*"]` → `branches: [develop, "project/*/develop", "release/*", "hotfix/*"]`。`ci` の `pull_request` の branches は変えない。
- 指示文の変更案: `cli:.agents/specdojo-orchestrator.agent.md` 43 行目の「`feature/&lt;topic&gt;`・`hotfix/&lt;topic&gt;` で、fast-forward に限る」を「`feature/&lt;topic&gt;`・`release/&lt;topic&gt;`・`hotfix/&lt;topic&gt;` で、fast-forward に限る」にする（写しと `templates/` は正本から作り直す）。プロジェクトリポジトリの `CLAUDE.md`・`AGENTS.md` 16 行目と `cli:CLAUDE.md` 16 行目の「`feature/&lt;topic&gt;`…・`hotfix/&lt;topic&gt;`」の間に「`release/&lt;topic&gt;`」を足す。`.github/copilot-instructions.md` 19 行目の「single-segment `feature/&lt;topic&gt;` and `hotfix/&lt;topic&gt;`」を「single-segment `feature/&lt;topic&gt;`, `release/&lt;topic&gt;` and `hotfix/&lt;topic&gt;`」にする。
- skill `prj-0001-release` の変更案（`.agents/skills/prj-0001-release/SKILL.md` と `.claude/skills/` の写し）: 前提に「公開の準備を始めるときに `develop` から `release/&lt;版&gt;` を切り、公開の前の直し・版の更新・CHANGELOG はそこへ入れる」を足す。手順 6 を feature ブランチでなく `release/&lt;版&gt;` での版の更新にする。手順 9 を `release/&lt;版&gt;` の push（`push-range --repo cli --branch release/&lt;版&gt;` で範囲を示して承認後に `guarded-push`）にする。手順 10 を「利用者が `release/&lt;版&gt;` で」にする。手順 11 に「公開の後、`main` を `develop` へ merge して送り、利用者が `release/&lt;版&gt;` を消す」を足す。全文は個票に記載。
- CHANGELOG に書く事項（個票の同名の小節に記載）: 追加「`specdojo guarded-push --repo &lt;name&gt;` と `push-range --repo &lt;name&gt;` が、プロダクトリポジトリの `release/&lt;topic&gt;` を送れるようになった。プロジェクトリポジトリの `release/*` は今までどおり送らない。`repos[].preview_branch` に `release/*` を宣言できないことも変わらない」。変更「Git ブランチ運用標準が `release/&lt;版&gt;` を使えるようにした（今までは禁止）。常設することと公開の後も残すことは引き続き禁止する」。移行の注意: なし。
- `_ASSUMPTION_:` `publish.mjs` の `--develop-branch &lt;ブランチ&gt;` を明示したときは、今までどおり現在のブランチとの一致だけを確かめ、版の違う `release/*` も通す。完了条件の「版の違う `release/*` は止める」は指定なしの場合（`hotfix/&lt;版&gt;` と同じ扱い）として実装した。明示した場合も止めるなら `resolveDevelopBranch` の `requested` の分岐に版の照合を足す。
- `_ASSUMPTION_:` `guarded-push` の `release/&lt;topic&gt;` は `hotfix/&lt;topic&gt;` と同じく名前を版の形に限らない（版との一致の確認は `publish.mjs` が行う）。`release/&lt;版&gt;` の削除は `guarded-push` の範囲の外のため利用者が行う。
- オーケストレーターが行うこと: 作業内容 4（保護された設定の反映、使い捨ての clone での流れの確認）、`cli` での `specdojo index stale-translations --strict` の実行（executor の sandbox では起動の承認が要り流せなかった。英訳 3 件の `source_hash` が原文の sha256sum と一致することは確認済み）。
- `CONTRIBUTING.md` に節「公開の準備中も develop の変更を続ける」を 7.2 として足し、以降の節番号を 1 つずつ送った（「パッチを出す」は 7.3、「承認して公開する」は 7.4、「注意」は 7.5）。節名での参照は変わらない。
- 作業用のファイル `tmp/vkds-edit-ja.mjs`（未実行の置換スクリプト）が project の worktree の `tmp/` に残っている。commit の対象外。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script がない）
- 人の確認が必要: `npx tsx src/specdojo.ts index stale-translations --strict (in cli)`（sandbox で起動の承認が要り実行できなかった。英訳 3 件の `source_hash` が原文の sha256sum と一致することは確認済み。オーケストレーターが流して古い翻訳 0 件を確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-VKDS` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch       | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-VKDS` | `cli`      | `feature/release-branch` | `exec/prj-0001-PJR-VKDS` | merged    | not applicable | `e0a945a59a964ef33f6f97d21281c4b66c476345` | 2026-12-27T09:18:57.949Z |
| `prj-0001:PJR-VKDS` | `vscode`   | `develop`                | `exec/prj-0001-PJR-VKDS` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T09:18:57.949Z |

<!-- markdownlint-enable MD013 -->
