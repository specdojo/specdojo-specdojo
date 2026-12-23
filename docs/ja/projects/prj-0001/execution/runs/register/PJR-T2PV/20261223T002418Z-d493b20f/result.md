---
specdojo:
  id: prj-0001:xer-pjr-t2pv-20261223t002418z-d493b20f
  type: exec-result
  task_id: PJR-T2PV
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-T2PV/20261223T002418Z-d493b20f/plan.md
  started_at: "2026-12-23T00:24:32.761Z"
  completed_at: "2026-12-23T00:39:36.267Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: node ../cli/packages/docs-lint/bin/specdojo-docs-lint.js translation-structure --help"
---

# Edit Result

## 1. 実施内容

- draft の英訳の第 5 組にあたる 16 件（recipe 4 件、rulebook 5 件、sample 4 件、template 3 件）の英語版を、`cli:docs/en/specdojo/` に新規作成した。
- 個票の作業内容・対応結果・関連ドキュメントを更新した。
- executor の確認では、新規 16 件の整形と lint は通過し、日本語の残りはなかった。`source_hash` を修正した後に `translations.test.ts` を再実行して通過し、`source_hash` は 16 件とも原文と一致したと報告されている。
- 用語の警告の一覧は確認できていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/bps-recipe.md`: `bps-recipe` の英語版を新規作成した。
- `cli:docs/en/specdojo/recipes/cbt-consistency-recipe.md`: `cbt-consistency-recipe` の英語版を新規作成した。
- `cli:docs/en/specdojo/recipes/cbt-contracts-recipe.md`: `cbt-contracts-recipe` の英語版を新規作成した。
- `cli:docs/en/specdojo/recipes/cbt-policy-recipe.md`: `cbt-policy-recipe` の英語版を新規作成した。
- `cli:docs/en/specdojo/rulebooks/bes-index-rulebook.md`: `bes-index-rulebook` の英語版を新規作成した。
- `cli:docs/en/specdojo/rulebooks/bps-rulebook.md`: `bps-rulebook` の英語版を新規作成した。
- `cli:docs/en/specdojo/rulebooks/cbt-consistency-rulebook.md`: `cbt-consistency-rulebook` の英語版を新規作成した。
- `cli:docs/en/specdojo/rulebooks/cbt-contracts-rulebook.md`: `cbt-contracts-rulebook` の英語版を新規作成した。
- `cli:docs/en/specdojo/rulebooks/cbt-policy-rulebook.md`: `cbt-policy-rulebook` の英語版を新規作成した。
- `cli:docs/en/specdojo/samples/bes-index-sample.md`: `bes-index-sample` の英語版を新規作成した。
- `cli:docs/en/specdojo/samples/bps-sample.md`: `bps-sample` の英語版を新規作成した。
- `cli:docs/en/specdojo/samples/cbt-consistency-sample.md`: `cbt-consistency-sample` の英語版を新規作成した。
- `cli:docs/en/specdojo/samples/cbt-contracts-sample.md`: `cbt-contracts-sample` の英語版を新規作成した。
- `cli:docs/en/specdojo/templates/bps-template.md`: `bps-template` の英語版を新規作成した。
- `cli:docs/en/specdojo/templates/cbt-consistency-template.md`: `cbt-consistency-template` の英語版を新規作成した。
- `cli:docs/en/specdojo/templates/cbt-contracts-template.md`: `cbt-contracts-template` の英語版を新規作成した。

## 3. 申し送り

- 用語の警告の一覧は未確認。translation-structure の CLI が承認待ちで実行できず、translations.test.ts は警告の中身を表示しない。「確かめること」（列名 What to verify）と「要求の文書」（Requirement document）は CLI の表示名に合わせたため、用語集の訳と異なり警告が出る見込み。
- 翻訳標準との差: 契約一覧の表の決まった値と列名（Own・Counterpart・Population・All、Source of truth など）は、CLI の messages/en.ts が定義する英語の値だけにし、日本語の値は残していない。
- 表記の差（範囲外のため未変更）: 既存の cli:docs/en/specdojo/references/deliverables-reference.md は「自分・相手」を own side / other side としており、今回の own / counterpart と異なる。
- 用語集に無く訳した語: 段=stage、関門=gate、代役=stand-in（`cbt-*`）、母集団=population、担保先=where it is covered、該当なしの組=pairs that do not apply（`cbt-contracts-*`）、両立性=compatibility、詳細化=refinement、後方互換=backward compatibility、妥当性=validity（`cbt-*`）、起点領域=starting area、受領金額=amount received、支払区分=payment category（`bes-index-*`）、転記漏れ=copying omission（`cbt-contracts-*`）、習熟時間=time to become proficient（cbt-contracts-sample）、保留記録=hold record、補充不要記録=record that replenishment is not needed、重複不要記録=record that no new request is needed because of a duplicate（bps-sample）。
- 英語版が無い参照先の章名を仮に訳したもの（参照先の英訳時に見出しとそろえる）: cbt-test-code-rulebook（Test names and contracts、Records of tests performed by people）、opr-rulebook（Acceptance check of operations work）、clis-sample（Input information、Output information、Operations and command references、Decisions on exit、Printing not complete）、cbt-policy-sample（Stages and gates、How to divide contracts）、印刷コマンド連携仕様（Format of the result）、receipt-print-reference（Result）。
- リンクだけで英語版が無い参照先: mip-index-rulebook、dmd-rulebook、stsd-rulebook、cdsd-rulebook、cbt-smoke-rulebook、sac-sample、`nfr-*-sample`、ifx-api-sample、ifx-cmd-sample、`opr-*-sample`。
- cli worktree の git status は承認待ちで実行できていない。executor が cli で書いたのは新規 16 件だけで、一時ファイルは作っていない。

## 4. 進め方

翻訳標準と用語集に従って第 5 組の 16 件を英訳し、整形、lint、日本語の残りの検索、翻訳の構造テストで確認した。翻訳標準や用語集と異なる扱いをした点と、仮に訳した章名は、申し送りに記録した。
