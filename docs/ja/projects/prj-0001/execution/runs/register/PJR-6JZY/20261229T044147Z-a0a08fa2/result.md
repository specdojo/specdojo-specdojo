---
specdojo:
  id: prj-0001:xer-pjr-6jzy-20261229t044147z-a0a08fa2
  type: exec-result
  task_id: PJR-6JZY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-6JZY/20261229T044147Z-a0a08fa2/plan.md
  started_at: "2026-12-29T04:42:02.275Z"
  completed_at: "2026-12-29T05:53:44.545Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 会計連携の sample 12 種と英語版（計 24 ファイル）を、確定済みの型と組の中の整合に合わせて直した。再開後に差分と個票を読み、書きかけや誤りが無いこと、英語版の `source_hash` が 12 種とも現在の日本語版と一致することを確かめた。追加の直しは無い。12 種とも、親の検証が通れば確定してよいと判断し、根拠と CHANGELOG に書く事項を個票に書いた。`status` と確定済みの 6 種は変えていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/samples/kinuya-accounting-bac-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-bes-advisor-report-sent-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-bes-import-reconciled-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-bes-journal-file-issued-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-br-journal-mapping-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-br-monthly-import-content-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-br-receivable-check-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-cdfd-bridge-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-cdfd-overview-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-prj-overview-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-prj-scope-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-prj-success-criteria-and-acceptance-criteria-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-bac-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-bes-advisor-report-sent-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-bes-import-reconciled-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-bes-journal-file-issued-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-br-journal-mapping-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-br-monthly-import-content-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-br-receivable-check-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-cdfd-bridge-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-cdfd-overview-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-prj-overview-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-prj-scope-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/kinuya-accounting-prj-success-criteria-and-acceptance-criteria-sample.md`: 変更

## 3. 申し送り

- 判断: 対象の 12 種（`prj-overview`、`prj-scope`、`prj-success-criteria-and-acceptance-criteria`、`bac`、`cdfd-overview`、`cdfd-bridge`、`bes` の 3 種、`br` の 3 種）は、どれも親の検証が通れば確定してよい。直しが残る対象は無い。対象ごとの根拠は個票の「対象ごとの判断」にある。`ready` にするかは indie が決める。
- 確定済みの文書の側の食い違い（直していない）: `dmd-opening-balance` は、問屋への未払の移行元に台帳の M-12 が求める `_ASSUMPTION_` と ID が無く、台帳の F-07 で事実である「問屋 2 社」を仮定と書いている。`mip-index`・`dmd-opening-balance`・業務プロセスの 3 種は、`based_on` に事実の台帳が無く、印に台帳の ID が無い。`mip-index` と `prj-fact-ledger` の英語版には、ほかの英語版と違う語が残る。台帳へ足す案は個票に書いた。どれも 12 種の確定を妨げない。直すかと時期を決める必要がある。
- 利用者の文書への影響: 型の章・列・ID の決まりは変えておらず、利用者が既に書いた文書の直しが要る変更は無い。
- CHANGELOG に書く事項: きぬやの会計連携の sample 12 種と英語版を、型と組の中の整合で直した。橋渡しの CDFD の図に起点と知らせた日を足し、業務イベントに確認例を足し、仮置き・未決の箇所から事実の台帳へたどれるようにした。利用者の文書の直しは要らない（PJR-6JZY）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-6JZY` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ---------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-6JZY` | `cli`      | `feature/next-0230` | `feature/accounting-samples-pre-confirm` | merged    | not applicable | `ee0696a125f2ac98c1760108f1b3471c70b1b434` | 2026-12-29T05:54:13.328Z |
| `prj-0001:PJR-6JZY` | `vscode`   | `develop`           | `feature/accounting-samples-pre-confirm` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T05:54:13.328Z |

<!-- markdownlint-enable MD013 -->
