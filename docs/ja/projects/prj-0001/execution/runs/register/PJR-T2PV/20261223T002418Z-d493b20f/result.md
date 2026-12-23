---
specdojo:
  id: prj-0001:xer-pjr-t2pv-20261223t002418z-d493b20f
  type: exec-result
  task_id: PJR-T2PV
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-T2PV/20261223T002418Z-d493b20f/plan.md
  started_at: "2026-12-23T00:24:32.761Z"
  completed_at: "2026-12-23T00:54:21.641Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 対象 16 件の英語版が cli:docs/en/specdojo/ にそろっていることを確かめ、orchestrator が流した用語の検査の結果（構造の誤り 0、用語の警告 21 件）を個票に反映した。英訳の本文は再開後に変えていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/bps-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/cbt-consistency-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/cbt-contracts-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/cbt-policy-recipe.md`: 追加
- `cli:docs/en/specdojo/rulebooks/bes-index-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/bps-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cbt-consistency-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cbt-contracts-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cbt-policy-rulebook.md`: 追加
- `cli:docs/en/specdojo/samples/bes-index-sample.md`: 追加
- `cli:docs/en/specdojo/samples/bps-sample.md`: 追加
- `cli:docs/en/specdojo/samples/cbt-consistency-sample.md`: 追加
- `cli:docs/en/specdojo/samples/cbt-contracts-sample.md`: 追加
- `cli:docs/en/specdojo/templates/bps-template.md`: 追加
- `cli:docs/en/specdojo/templates/cbt-consistency-template.md`: 追加
- `cli:docs/en/specdojo/templates/cbt-contracts-template.md`: 追加

## 3. 申し送り

- 用語の検査は orchestrator が代わりに流した。16 件とも構造の誤り 0、用語の警告 21 件。警告は主に語義の違い（要求・完了・担当・モデル・配置など）と、CLI の表示名に合わせた `Treatment`・`What to verify` による。同じ組のレビューの項目で見る。
- 翻訳標準との差: 契約一覧の表の決まった値と列名（Own・Counterpart・Population・All、Source of truth など）は、CLI が定義する英語の値だけにし、日本語の値は残していない。
- 表記の差（範囲外のため未変更）: 既存の `cli:docs/en/specdojo/references/deliverables-reference.md` は「自分・相手」を own side / other side としており、今回の own / counterpart と異なる。
- 用語集に無く訳した語: 段=stage、関門=gate、代役=stand-in、両立性=compatibility、詳細化=refinement、後方互換=backward compatibility、妥当性=validity（`cbt-*`）、母集団=population、担保先=where it is covered、該当なしの組=pairs that do not apply、転記漏れ=copying omission（`cbt-contracts-*`）、習熟時間=time to become proficient（`cbt-contracts-sample`）、起点領域=starting area、受領金額=amount received、支払区分=payment category（`bes-index-*`）、保留記録=hold record、補充不要記録=record that replenishment is not needed、重複不要記録=record that no new request is needed because of a duplicate（`bps-sample`）。
- 英語版が無い参照先の章名を仮に訳したもの（参照先の英訳時に見出しとそろえる）: `cbt-test-code-rulebook`（Test names and contracts、Records of tests performed by people）、`opr-rulebook`（Acceptance check of operations work）、`clis-sample`（Input information、Output information、Operations and command references、Decisions on exit、Printing not complete）、`cbt-policy-sample`（Stages and gates、How to divide contracts）、印刷コマンド連携仕様（Format of the result）、`receipt-print-reference`（Result）。
- リンクだけで英語版が無い参照先: `mip-index-rulebook`、`dmd-rulebook`、`stsd-rulebook`、`cdsd-rulebook`、`cbt-smoke-rulebook`、`sac-sample`、`nfr-*-sample`、`ifx-api-sample`、`ifx-cmd-sample`、`opr-*-sample`。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links が定義されていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-T2PV` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-T2PV` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-T2PV` | merged    | not applicable | `ebfccb5e5d691a390ad7903837647c662423f69f` | 2026-12-23T00:55:23.649Z |
| `prj-0001:PJR-T2PV` | `vscode`   | `develop`              | `exec/prj-0001-PJR-T2PV` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T00:55:23.649Z |

<!-- markdownlint-enable MD013 -->
