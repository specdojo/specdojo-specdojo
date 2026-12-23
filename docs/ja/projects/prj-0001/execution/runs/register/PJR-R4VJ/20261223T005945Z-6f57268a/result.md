---
specdojo:
  id: prj-0001:xer-pjr-r4vj-20261223t005945z-6f57268a
  type: exec-result
  task_id: PJR-R4VJ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-R4VJ/20261223T005945Z-6f57268a/plan.md
  started_at: "2026-12-23T01:03:29.712Z"
  completed_at: "2026-12-23T01:19:42.255Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- draft の文書と型 17 件の英語版を cli:docs/en/specdojo/ に作り、個票 PJR-R4VJ の作業内容・対応結果・関連ドキュメントを埋めた。見出し・表の行・リスト項目の数と wikilink を含む行数は原文と一致し、日本語の残りはない。構造の検査は親の検証に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/cbt-smoke-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/cbt-test-code-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/cdfd-uc-recipe.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cbt-smoke-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cbt-test-code-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cdfd-d2-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cdfd-d2-sequence-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cdfd-mermaid-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cdfd-mermaid-sequence-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cdfd-uc-rulebook.md`: 追加
- `cli:docs/en/specdojo/samples/cbt-policy-sample.md`: 追加
- `cli:docs/en/specdojo/samples/cbt-smoke-sample.md`: 追加
- `cli:docs/en/specdojo/samples/cbt-test-code-sample.md`: 追加
- `cli:docs/en/specdojo/samples/cdfd-uc-sample.md`: 追加
- `cli:docs/en/specdojo/templates/cbt-policy-template.md`: 追加
- `cli:docs/en/specdojo/templates/cbt-smoke-template.md`: 追加
- `cli:docs/en/specdojo/templates/cbt-test-code-template.md`: 追加

## 3. 申し送り

- 構造の検査（cli:test-docs）は executor では流していない。親の検証で確かめる。
- 用語の警告の一覧は orchestrator が流して見る。cbt の「段」は stage、「要求」は requirement と訳したため（先に英訳された cbt の文書に合わせた）、警告に出る可能性がある。用語集に無い語の訳は個票の対応結果に一覧がある。
- 英語版がまだ無い参照先の見出しを仮に訳した: `nfr-performance` の rulebook の 3 章と `opr-incident-sample` の 2 章。文字列は個票の対応結果にある。これらの英訳のときに見出しをそろえる。
- 英語版がまだ無い文書への wikilink が残っている（sac-sample、nfr の sample、clis-sample、ifx-api-sample、ifx-cmd-sample、opr-incident-sample など）。原文と同じ ID のままにした。
- “Minimal styles for a clean appearance” への参照は、見出しの末尾の “(optional)” を省いている。原文の参照も「（任意）」を省いており、それに合わせた。
- バッククォートの中の日本語のテスト名と結果の値、Mermaid のノード ID も英語にした。日本語を残さない完了条件に合わせたものである。
- cli の worktree の git status は許可が要るため流していない。更新時刻で調べた範囲では、cli で変わったのは対象の 17 件だけである。
- 一時ファイルは作っていない。
- 適用外の検証: `npm run validate:history-links`（project の package.json にこのスクリプトが無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-R4VJ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-R4VJ` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-R4VJ` | merged    | not applicable | `dbb87fce3a60268377708fe305ec8c4b842c7970` | 2026-12-23T01:20:23.879Z |
| `prj-0001:PJR-R4VJ` | `vscode`   | `develop`              | `exec/prj-0001-PJR-R4VJ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T01:20:23.879Z |

<!-- markdownlint-enable MD013 -->
