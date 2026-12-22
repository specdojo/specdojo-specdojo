---
specdojo:
  id: prj-0001:xer-pjr-yt7b-20261222t171901z-747da03a
  type: exec-result
  task_id: PJR-YT7B
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-YT7B/20261222T171901Z-747da03a/plan.md
  started_at: "2026-12-22T17:19:13.303Z"
  completed_at: "2026-12-22T17:30:02.853Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- exec-config-guide と exec-worktree-guide の英語版を cli:docs/en/specdojo/guides/ に新規作成した（同じ specdojo.id、status は draft、`translated_from` は今の原文の `source_hash`）。
- 構造の検査（translations.test.ts）、Prettier、markdownlint が通り、英語版に日本語は残っていない。
- 個票の作業内容と対応結果に、用語集に無い語の訳と、英語版がまだ無い参照先の一覧を記録した。
- 用語の warning の一覧は未確認で、tmp/ の一時ファイル 2 件は権限が無く削除できていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 追加
- `cli:docs/en/specdojo/guides/exec-worktree-guide.md`: 追加

## 3. 申し送り

- 一時ファイルの削除: project の task worktree に tmp/assemble.mjs と tmp/exec-worktree-guide.draft.md が残っている。executor の権限では rm を実行できなかった。tmp/ は commit の対象外だが、完了条件「一時ファイルを残さない」を満たすには、この 2 件の削除か worktree の撤去が要る。
- 用語の warning の確認: specdojo-docs-lint translation-structure は承認が要るため実行できず、用語の warning の一覧を見ていない。cli のルートで `node packages/docs-lint/bin/specdojo-docs-lint.js translation-structure docs/en/specdojo/guides/exec-config-guide.md docs/en/specdojo/guides/exec-worktree-guide.md` を流し、当たる語だけを直す。error にあたる構造の食い違いは translations.test.ts で無いことを確かめた。
- 用語集に無く、訳して使った語: 分割コマンド=split commands、実体=entity、合流=join、枠=slot、手当て=remedy、止まり=stop、無人実行=unattended execution、秘匿処理=masking、合成コマンド=composite command、畳む=fold。場所は個票の対応結果にある。繰り返し使う語なので、用語集への追加を検討する。
- 英語版がまだ無い参照先: multi-repository-guide、schedule-operation-guide、schedule-design-guide、exec-watch-guide、specdojo-config-reference、template-authoring-standard、approach-reference、git-branching-standard、command-reference-exec、command-reference-grade、sysd-antigravity-agent-settings。見出しを挙げた箇所は仮の訳なので、英語版ができたら文字列をそろえる（仮の見出しの一覧は個票の対応結果にある）。
- 適用外の検証: `npm run validate:history-links`（個票を変更したが、project の package.json に validate:history-links script が無い）
- 人の確認が必要: `npx specdojo-docs-lint translation-structure ../cli/docs/en/specdojo/guides/exec-config-guide.md`（executor の権限では承認が要るため実行できなかった。人が cli のルートで 2 件に対して流し、用語の warning を確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-YT7B` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-YT7B` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-YT7B` | merged    | not applicable | `14e6a5474247f98eba85e614689521badedd0d9a` | 2026-12-22T17:30:43.621Z |
| `prj-0001:PJR-YT7B` | `vscode`   | `develop`              | `exec/prj-0001-PJR-YT7B` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T17:30:43.621Z |

<!-- markdownlint-enable MD013 -->
