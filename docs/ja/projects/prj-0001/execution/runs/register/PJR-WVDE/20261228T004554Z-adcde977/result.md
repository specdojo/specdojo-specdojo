---
specdojo:
  id: prj-0001:xer-pjr-wvde-20261228t004554z-adcde977
  type: exec-result
  task_id: PJR-WVDE
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-WVDE/20261228T004554Z-adcde977/plan.md
  started_at: "2026-12-28T00:46:49.043Z"
  completed_at: "2026-12-28T00:58:13.266Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 対象 8 種（19 ファイル）と正本を全文読み、型ごとの判定・要点・直すことの一覧を個票の対応結果に書いた。確定してよい 5 種（ifx-api・clis・uis・sf-index・cdr）、直してから確定 2 種（ifx-cmd・cdsd）、indie が決める 1 種（ifx-msg）。変更は個票だけで、cli・vscode と `status` は変えていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- F-1（ifx-cmd、直してから確定）: cli:docs/ja/specdojo/rulebooks/ifx-cmd-rulebook.md を `ready` にすると、schema の列挙値の網羅検査（`npm run validate:schema:rulebook-enums`、`npm run validate:schema` の一部）が落ちる。本文に無い値は `template`・`draft`・`ready`・`deprecated`・`argument`・`option`・`positional`・`literal`・`generated`・`config`・`secret`・`user_input` の 12 個。直し方の案: 45 行の `type` の値を「`api`（雛形自身は `template`）」、47 行の `status` の値を「`draft` / `ready` / `deprecated`」にし、69 行の `arguments` の段落に `kind` と `value_source` の値を 1 文で足す。
- F-1 の確かめ: sandbox で node を起動できず検査コマンドは実行していない。cli:packages/docs-lint/src/validate-rulebook-schema-enums.ts の正規表現を grep で再現して確かめた。直した後、rulebook を `ready` にした状態で `npm run validate:schema:rulebook-enums`（cli）が通ることを確かめる必要がある。
- F-2（cdsd、直してから確定）: cli:docs/ja/specdojo/rulebooks/cdsd-rulebook.md の 82 行「保管場所一覧（SLL）」と 101 行「SLL」を `SLD` にする。保管場所の型は `sld`（specdojo:sld-rulebook）で、`sll-` は新規に採番しない旧い接頭辞。2026-12-24 の採点結果にも同じ指摘が残っている。
- D-1（ifx-msg、indie が決める）: cli:docs/ja/specdojo/samples/ifx-msg-sample.yaml は 10 行と 27 行で、連携が ifx-index の sample に未掲載と明記している。rulebook は「一覧に行を置いてから作る」と定める。案 A（お勧め）: 今のまま確定する。案 B: 確定の前に ifx-index の sample（`ready`）へ `kind: メッセージ` の行を足し、注記を外す。
- F-1 と F-2 の直しはこの項目では行っていない（調べるだけの項目）。直す todo の起票が要る。
- 確定を止めない食い違い 5 件（A-1 sf-index の sample で P-04 を移した理由が無い、A-2 画面・CLI の索引の型が無い、A-3 uis と clis の章名の違い、A-4 cdr の `base_path` の例が `&lt;repo&gt;:` の形に触れていない、A-5 sample 同士の商品の識別子の違い）を個票の対応結果に残した。
- ifx-cmd の recipe・sample・template は既に `ready` で、rulebook だけが `draft`。ほかの 7 種は sample・template とも `draft`。
- 個票の作業内容の表は、起票時の既定の行（再現・テストの追加）が調べるだけの項目に合わないため、実際の作業 3 行に置き換えて `done` にした。
- 一時ファイル `tmp/wvde-enum-check.mts`（project の worktree、commit の対象外）を sandbox の制約で消せずに残した。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script が無い（Missing script））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-WVDE` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                                    | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------- | ---------------------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-WVDE` | `cli`      | `feature/next-0230` | `feature/kata-confirm-review-interface-design` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T00:58:43.727Z |
| `prj-0001:PJR-WVDE` | `vscode`   | `develop`           | `feature/kata-confirm-review-interface-design` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T00:58:43.727Z |

<!-- markdownlint-enable MD013 -->
