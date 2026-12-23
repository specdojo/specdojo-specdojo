---
specdojo:
  id: prj-0001:xer-pjr-18qb-20261223t015708z-7ae95a71
  type: exec-result
  task_id: PJR-18QB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-18QB/20261223T015708Z-7ae95a71/plan.md
  started_at: "2026-12-23T01:57:18.714Z"
  completed_at: "2026-12-23T05:49:46.710Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 第 11 組の 16 件を原文と 1 文ずつ照合し、英語だけでも通読して 15 件を直した（`nfr-usability-rulebook.md` は変更なし）。意味・強さ・範囲の誤り 11 件、用語集に合わせた訳語（責任分界・一次対応）、OPR の見出しの統一を直し、個票の作業内容と対応結果を記入した。1 回目の試行が直した `nfr-security-safety` の 2 件は今の文面を全文照合し直したが、直す前の文面は読めず対比の表に書けていない。構造の検査と lint は親の検証に任せた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/rulebooks/nfr-security-safety-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/opd-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/opd-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/opr-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/nfr-security-safety-sample.md`: 変更
- `cli:docs/en/specdojo/samples/nfr-usability-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opd-access-control-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opd-incident-management-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opd-index-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opd-monitoring-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opr-access-control-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opr-backup-restore-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opr-batch-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opr-change-sample.md`: 変更
- `cli:docs/en/specdojo/templates/opr-template.md`: 変更

## 3. 申し送り

- 1 回目の試行が直した `cli:docs/en/specdojo/rulebooks/nfr-security-safety-rulebook.md`（8 行）と `cli:docs/en/specdojo/samples/nfr-security-safety-sample.md`（1 行）は、直す前の文面を executor から読めなかった（product リポジトリの `git diff` が許可されていない）。この 2 件の原文・直す前・直した訳の対比は個票の表に書けていない。今の文面は原文と全文照合し直し、誤りがないことを確かめた。直す前の文面は orchestrator が cli の `git diff` で確かめる。
- 構造の検査（`cli:tests/docs/specdojo/translations.test.ts`）と Markdown・frontmatter の lint は親の検証（`cli:test-docs`、`cli:lint-md-changed`、`cli:lint-fm-changed`）に任せた。executor は 16 件と個票に Prettier を実行した。用語の警告の一覧は orchestrator が流して見る。
- 初動は用語集に無い。一次対応を用語集どおり `first response` にしたため、同じ表・同じ文に並ぶ初動を `initial response` に訳し分けた（`_ASSUMPTION_`）。これに伴い `opd-index` の英語の見出しが “Monitoring and alert policy (indicators, thresholds, notification destinations, and initial response)” に変わった。範囲の外の `cli:docs/en/specdojo/references/deliverables-reference.md` は小文字の言い換えで `first response`・`team structure` と書いており、直していない。
- OPR の見出し（template・作成ルール・完成例 4 件）を、別の組が訳した `opr-index-sample.md`・`opr-incident-sample.md`・`opr-monitoring-sample.md`・`opr-support-sample.md` の英語の見出しにそろえた。「手順適用範囲・前提」だけは、この組が “Scope of application and premises of the procedures”、別の組が “Scope and premises of the procedures” のままである。用語集の「適用範囲」は `scope of application` なのでこの組は変えていない。別の組のレビューでそろえる。
- 運用の語の訳がこの組と別の組で割れている（この組 / 別の組: 棚卸し account audit / account inventory、緊急権限 emergency access / emergency permissions、取得日 backup date / capture date、誤検知 false detection / false positive、暫定対応 provisional handling / interim response、死活 up/down status / liveness、連絡帳 message book / contact notebook、分冊 separate document / separate volume、閉店 closing time / close of business、停止 suspend / deactivate）。用語集に足した後に両方の組を合わせて直す。
- 決まりの案（翻訳標準・用語集は変えていない）: 「〜し直す」はやり直しを落とさず `redo`・`re-`・`again` で訳す。用語集の「責任分界」に「責任境界（`responsibility boundary`）と訳し分ける」注記を足す。用語集に「初動」（`initial response`）を足す。用語集に上の運用の語を足す。同じ template から作る文書の見出しは template の英語版と同じ文字列にする決まりを足す。
- 原文の側の食い違い（直していない）: `cli:docs/ja/specdojo/rulebooks/opr-rulebook.md` は `specdojo:docs-structure-guide` を「ドキュメント構造ガイド」と書き、`opd-rulebook.md`・`opd-index-rulebook.md` は「ドキュメント構成ガイド」と書く。`cli:docs/ja/specdojo/samples/opd-index-sample.md` の「変更管理」の導入文は「承認が要るか」と書くが、表の列は「承認者」である。`opr-access-control-sample.md`・`opr-backup-restore-sample.md`・`opr-batch-sample.md` は「夜間バックアップ」、`opd-index-sample.md`・`opd-monitoring-sample.md` は同じ監視対象を「閉店後のバックアップ」と書く。
- 完成例の H1 は、この組がコロン入り（“Kinuya Candy Shop Sales Management System: Operations Procedure (…)”）、別の組の `opr-index-sample.md` などはコロンなしである。wikilink の表示名には影響しないため直していない。
- 一時ファイルは作っていない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-18QB` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-18QB` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-18QB` | merged    | not applicable | `c020b0283c7c592e8a53f34274b2e3d1c9d807ae` | 2026-12-23T05:50:27.380Z |
| `prj-0001:PJR-18QB` | `vscode`   | `develop`              | `exec/prj-0001-PJR-18QB` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T05:50:27.380Z |

<!-- markdownlint-enable MD013 -->
