---
specdojo:
  id: prj-0001:xer-pjr-q6et-20261228t103620z-dc42419c
  type: exec-result
  task_id: PJR-Q6ET
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-Q6ET/20261228T103620Z-dc42419c/plan.md
  started_at: "2026-12-28T10:36:41.769Z"
  completed_at: "2026-12-28T10:58:59.516Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 対象 12 種（32 ファイルと対応 schema）を全文読み、個票の対応結果に型ごとの判定・直すことの一覧（F1〜F7）・indie が決めること（D1）・型の要点を記入した。確定してよい 5 種（`ifx-api`・`ifx-cmd`・`cdr`・`dss`・`gl`）、直してから確定 6 種（`imp-business`・`imp-data`・`imp-interface`・`imp-operations`・`mip-index`・`mtp`）、indie が決める 1 種（`ifx-msg`）。変更は個票 1 ファイルだけで、型のファイルと `status` は変えていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 判定: 確定してよい＝`ifx-api`・`ifx-cmd`・`cdr`・`dss`・`gl`。直してから確定＝`imp-business`（F2）、`imp-data`・`imp-interface`・`imp-operations`（F1・F2）、`mip-index`（F3・F4）、`mtp`（F5・F6・F7）。indie が決める＝`ifx-msg`（D1）。詳細は個票の `対応結果` の表にある。
- F1（高）: `cli:docs/ja/specdojo/rulebooks/imp-data-rulebook.md` 53〜54 行、`imp-interface-rulebook.md` 54〜55 行、`imp-operations-rulebook.md` 57〜58 行。プロジェクト全体の場面で個票も `imp-business` も無いときの `based_on` の書き方が無い。案: `imp-business-rulebook.md` 50 行と同じく、変更の範囲の根拠にしたプロジェクト定義の文書の ID（例: `&lt;project-id&gt;:prj-scope`）を書く 1 文を足す。
- F2（高）: `cli:docs/ja/specdojo/samples/imp-business-sample.md` 9〜10 行、`imp-data-sample.md` 10〜11 行、`imp-interface-sample.md` 10〜11 行、`imp-operations-sample.md` 11〜12 行。`part_of` にプロジェクトの ID `prj-0001` を書いている。`part_of` は一覧・親の文書の ID を書く項目（`document-metadata-standard.md` 311 行、416〜425 行の例は `part_of: []`）。案: 4 つの sample から `part_of` の 2 行を消す。
- F3（高）: `cli:docs/ja/specdojo/samples/mip-index-sample.md` 78〜79 行と 117〜118 行が「サンプル照合」と動作確認を GO の条件にしているが、成功条件の表（66〜72 行）に項目が無い。`mip-index-template.md` 58 行と `mip-index-recipe.md` 175 行の決まりを外れる。案: 表に 2 行を足し、基準を `mtp-sample.md` 61 行・64〜66 行に合わせ、GO の最低条件と判定点を項目名で書く。
- F4（低）: `cli:docs/ja/specdojo/samples/kinuya-accounting-mip-index-sample.md` 68〜72 行（体制・役割が 2 列）と 106〜109 行（ハイパーケア方針が箇条書き）が、`mip-index-template.md` 62〜68 行・90〜96 行の表の形と違う（`sample-authoring-standard.md` 116 行）。案: template の表の形に書き直す。直さなくても既定の sample は一致している。
- F5（高）: `cli:docs/ja/specdojo/templates/mtp-template.md` 8 行の `id` が `_PROJECT_ID_:mtp-index` に固定で、`mtp-&lt;term&gt;` を `deliverable scaffold` で作ると ID が重なる（`cli:src/catalog/generate.ts` 93〜95 行）。12〜14 行の `based_on` も `mip-index`・`dmd-index` に固定で、`dmd-index` を作らない移行では解決できない。案: `id` を `_PROJECT_ID_:_LOCAL_ID_`、`based_on` を `_BASED_ON_` にする。
- F6（高）: `cli:docs/ja/specdojo/recipes/mtp-recipe.md` 19 行が章構成を `specdojo:mtp-rulebook` 任せにしており、章の順と 9 章目「関連ドキュメント」が recipe に無い（`recipe-authoring-standard.md` 57〜58 行に反する）。案: 参照を消し、「全体の作成手順」（33〜36 行）に 9 章の順と関連ドキュメントの内容を足す。
- F7（低）: `cli:docs/ja/specdojo/samples/mtp-sample.md` 90 行の列名「管理記録への転記」と `mtp-template.md` 48 行の「転記先」が違う。案: どちらかにそろえる。
- D1（indie が決める、`ifx-msg`）: `cli:docs/ja/specdojo/samples/ifx-msg-sample.yaml` 10 行・27 行は連携が一覧に未掲載と書き、`ifx-msg-rulebook.md` 29 行の「一覧に行を置いてから仕様を作る」を外れている。A: 今のまま確定（コメントが採用時の手順を説明し、`imp-interface-sample.md` 20 行も同じ筋）。B: `ifx-index-sample.yaml`（`ready`）に行を足し、関連する 2 つの sample も直す。お勧めは A。
- 判定に影響しない気づき: (1) `based_on` は `ifx-api`・`ifx-msg` で必須、`ifx-cmd`・`ifx-file` で任意。今のままで矛盾は無いが、任意を必須にそろえる変更は確定の後では利用者に響く。(2) `cli:docs/ja/specdojo/rulebooks/gl-rulebook.md` 2 行のトップレベルの `schema:` は、ほかの rulebook に無く、検査にも使われていない。害は無い。
- 残課題: F1〜F7 の修正と D1 の決定はこの項目では行っていない。indie の判断の後に別の項目で直す。
- 履歴リンクの検査は executor で実行できなかった。`package.json` に `validate:history-links` の script が無く、`npx specdojo-docs-lint history-links &lt;個票&gt;` は実行の許可が出なかった。個票の参照は wikilink とインラインコードのパスだけで書いた。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-Q6ET` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                                 | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------------- | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-Q6ET` | `cli`      | `feature/next-0230` | `feature/kata-pre-confirm-interface-impact` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T10:59:27.559Z |
| `prj-0001:PJR-Q6ET` | `vscode`   | `develop`           | `feature/kata-pre-confirm-interface-impact` | unchanged | not applicable | not applicable (no changes) | 2026-12-28T10:59:27.559Z |

<!-- markdownlint-enable MD013 -->
