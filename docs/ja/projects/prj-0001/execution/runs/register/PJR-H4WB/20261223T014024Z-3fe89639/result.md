---
specdojo:
  id: prj-0001:xer-pjr-h4wb-20261223t014024z-3fe89639
  type: exec-result
  task_id: PJR-H4WB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-H4WB/20261223T014024Z-3fe89639/plan.md
  started_at: "2026-12-23T01:40:38.146Z"
  completed_at: "2026-12-23T01:53:50.749Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 第 11 組の 16 件（rulebook 5・sample 10・template 1）を英訳し、cli:docs/en/specdojo/ に draft で新規作成した。個票の作業内容と対応結果も更新した。構造の error と用語の warning は executor では確かめていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/rulebooks/nfr-security-safety-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/nfr-usability-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/opd-index-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/opd-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/opr-rulebook.md`: 追加
- `cli:docs/en/specdojo/samples/nfr-security-safety-sample.md`: 追加
- `cli:docs/en/specdojo/samples/nfr-usability-sample.md`: 追加
- `cli:docs/en/specdojo/samples/opd-access-control-sample.md`: 追加
- `cli:docs/en/specdojo/samples/opd-incident-management-sample.md`: 追加
- `cli:docs/en/specdojo/samples/opd-index-sample.md`: 追加
- `cli:docs/en/specdojo/samples/opd-monitoring-sample.md`: 追加
- `cli:docs/en/specdojo/samples/opr-access-control-sample.md`: 追加
- `cli:docs/en/specdojo/samples/opr-backup-restore-sample.md`: 追加
- `cli:docs/en/specdojo/samples/opr-batch-sample.md`: 追加
- `cli:docs/en/specdojo/samples/opr-change-sample.md`: 追加
- `cli:docs/en/specdojo/templates/opr-template.md`: 追加

## 3. 申し送り

- `specdojo-docs-lint` は executor から起動できず、`translation-structure` を直接は流していない。見出し・表の行・wikilink を含む行の数は grep で照合し、16 件とも原文と一致した。構造の error は親の検証の `test:docs` で、用語の warning は orchestrator が確かめる。
- 日本語を残したのは `cli:docs/en/specdojo/rulebooks/opr-rulebook.md` のファイル名の例 2 つ（`運用手順.md`・`運用手順-障害対応.md`）だけで、英語の説明を添えた。
- rulebook がバッククォートで示す表の列名と定型句は、英語の sample・template と一致させるため英語にした。翻訳標準の「バッククォートの中の値は日本語でも残す」とは違う扱いなので、レビューで確かめる。
- 用語集に無い語の訳（棚卸し = account audit、緊急権限 = emergency access、死活 = up/down status、具体化 = elaboration など）は、個票の対応結果に一覧にした。再実行の「見送り」は、後で行う意味が無いため `defer` ではなく `skip` とした。
- 英語版がまだ無い参照先: `nfr-index-rulebook`（“Links to related documents”）、`opr-index-sample`（“Batch re-execution and handling of failures”。ほかの章も `opr-template` の英語の見出しに合わせて呼んだ）、`nfr-index-sample`、`nfr-availability-sample`、`nfr-operations-sample`、`opr-incident-sample`、`opr-monitoring-sample`、`opr-support-sample`、`uis-sample`。第 12 組（PJR-JNAT）の `opr` の文書は、見出しと訳語を `opr-template` の英語版に合わせる。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-H4WB` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-H4WB` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-H4WB` | merged    | not applicable | `15cbd137985dcc63937c7694b4994ffa2d4986c3` | 2026-12-23T01:54:32.850Z |
| `prj-0001:PJR-H4WB` | `vscode`   | `develop`              | `exec/prj-0001-PJR-H4WB` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T01:54:32.850Z |

<!-- markdownlint-enable MD013 -->
