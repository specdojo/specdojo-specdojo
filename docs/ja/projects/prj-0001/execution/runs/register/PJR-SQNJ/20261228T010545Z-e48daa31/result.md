---
specdojo:
  id: prj-0001:xer-pjr-sqnj-20261228t010545z-e48daa31
  type: exec-result
  task_id: PJR-SQNJ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SQNJ/20261228T010545Z-e48daa31/plan.md
  started_at: "2026-12-28T01:06:31.566Z"
  completed_at: "2026-12-28T01:25:27.905Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 対象の 54 種（確定前 43・確定済み 11）を、要る 21・要らない 26・indie が決める 7 に分け、理由・共通にできる組・作る順番と骨子・template を足さないほうがよい型・今ある recipe の気づきを個票の対応結果に書いた。変えたのは個票だけ。全文を読んだのは 21 種で、残りは全体方針・位置づけ・本文要件まで、6 種は見出しと章の表だけである。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 読んだ範囲: 全文は `nfr-*` の 9 種、`opd-index`、`opd`、`opr-index`、`opr`、`otp-index`、`otp`、`cop-index`、`cop`、`sf`、`uis`、`bds`、`dss` の 21 種。27 種は全体方針・位置づけ・本文要件と記述ガイドの途中まで。`imp-data`・`imp-interface`・`imp-operations`・`cdfd-d2`・`cdfd-d2-sequence`・`cdfd-mermaid-sequence` の 6 種は見出しと章の表、要点の行だけを見た。型ごとの内訳は個票の「実施内容と読んだ範囲」にある。
- 判定の件数: 要る 21 種（非機能要件の分冊 8、`sf-index`、`sf`、`opr-index`、`opr`、`cop-index`、`cop`、`otp-index`、`otp`、`opd-index`、`opd`、`uis`、`clis`、`dmd-index`）。新しく作る recipe は 9 本で、ほかに既存の `dmd-recipe` を `dmd-index` 向けに拡張する。要らない 26 種、indie が決める 7 種（影響調査の 4 種、`sysd`、`ccd-mermaid`、`dct`）。
- 作る順番: `nfr-recipe`（8 分冊で共通）→ `sf-index-recipe` → `sf-recipe` → `opr-recipe`（`opr-index` と共通）→ `cop-recipe`（`cop-index` と共通）→ `otp-recipe`（`otp-index` と共通）→ `opd-index-recipe`（`opd` と共通）→ `uis-recipe` → `clis-recipe` → `dmd-recipe` の拡張。骨子は個票の「要る型の作る順番と骨子」にある。
- 採点の結果では、対象の sample は全件 `pass`（83〜96 点）で、recipe のある型と差がなく、点数では要否を分けられなかった。指摘の文まで読んだのは非機能要件の 9 種と `cop`・`cop-index`・`otp` の sample で、ほかは点と件数、観点ごとの件数までである。
- indie の判断が要ること: 「indie が決める」の 7 種。推す案は、影響調査の 4 種と `dct` と `sysd` は要らない、`ccd-mermaid` は実際の成果物で浅さが出てから作る。
- `_ASSUMPTION_:` recipe の `rulebook`（1 つしか書けない）と rulebook の `recipe` の向きが一致しない組を、検査や plan の生成が受け付けるかは、実装を読んで確かめていない。前例（`cnd` と `cnd-mermaid` など 3 組）が通っていることからの推測である。`nfr-recipe` を作る前に確かめ、代表にする rulebook を決める。
- 宣言の食い違い（直すのは別の項目）: `dmd-index` は宣言が `not-needed` で本文が「要否は未判断」。`trc-requirements-to-specs` は生成するビューなのに recipe と template が省略（必要だが未整備）。`opd-index`・`opd`・`opr-index`・`dss`・`sld`・`sysd` は本文に「recipe は不要」とあり、宣言を変えるなら本文も直す。`opr` は省略で、同じ章を持つ `opr-index` は `not-needed`。`ifx-cmd` だけ recipe があり、`ifx-api`・`ifx-msg`・`ifx-file` は `not-needed`。
- 今ある recipe 44 本に、使われていないものは無かった（43 本は rulebook から宣言、1 本は `rulebook: none` の `exec-human-finalize-recipe`）。recipe の中身どうしの重なりは読み比べていない。
- 判定を rulebook の宣言と本文へ反映する作業（`undecided` の解消、省略と `not-needed` の直し）は、この項目の範囲の外で、別の項目が要る。
- `tmp/sqnj/` に作業用のスクリプト `fm.py` と `grade.mjs` が残っている。実行と削除の許可が下りず、使っていない。`tmp/` は commit の対象外だが、消してほしい。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-SQNJ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                     | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-SQNJ` | `cli`      | `feature/next-0230` | `feature/kata-recipe-necessity` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T01:25:57.918Z |
| `prj-0001:PJR-SQNJ` | `vscode`   | `develop`           | `feature/kata-recipe-necessity` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T01:25:57.918Z |

<!-- markdownlint-enable MD013 -->
