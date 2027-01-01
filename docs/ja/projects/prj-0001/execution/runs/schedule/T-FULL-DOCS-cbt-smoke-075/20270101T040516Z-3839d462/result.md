---
specdojo:
  id: prj-0001:xer-t-full-docs-cbt-smoke-075-20270101t040516z-3839d462
  type: exec-result
  task_id: T-FULL-DOCS-cbt-smoke-075
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-cbt-smoke-075/20270101T040516Z-3839d462/plan.md
  started_at: "2027-01-01T04:05:29.879Z"
  completed_at: "2027-01-01T07:29:14.245Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/080-test-specs/cbt-smoke.md
---

# Edit Result

## 1. 実施内容

- `cbt-smoke.md` の grade 指摘 F001〜F012 に対応した。F012 のうち、契約一覧への行の追加を待つ `_TODO_` は残した。
- 人の決定を待つ `_UNDECIDED_` と `_ASSUMPTION_` の印は残した。status、見出し、ID、ファイル名は変えていない。
- 大きさは executor の手元の概算で約 3,320 字（sample の約 2.4 倍）。major の上限の 2.5 倍は下回るが、minor の 1.5 倍は超えている。
- runner の検査のうち、実行された `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` は合格した。変更の種類に当たらない検査は非適用である。

## 2. 変更ファイル

- `cli:docs/ja/product/080-test-specs/cbt-smoke.md`: tmux ありの組の確認と、英語の組の `output_locale` が `en` であることを観測点に足した。npm の承認の後の失敗を 2 行に分けた。承認と反映で止まり前の版が残る場合は P2 として同じ指定で再実行し、反映の後（provenance・導入・起票）は P1 と hotfix のままとした。流し直して通った結果を合格に数えないことと、道筋より前の段の失敗の扱いを明記した。証跡に `init` の指定値を、公開時の環境に Node.js の前提（`&gt;=22.17`）を足した。`windows-unit` に関する誤った `_TODO_` の行と、「未作成」の `_TODO_` の行を削った。`bac-init` と `bac-register-lifecycle` を根拠の契約と `based_on` に足した。重複した記述と表を圧縮した。

## 3. 申し送り

- 判定の根拠にした大きさの値は executor の手元の概算で、runner の検査結果ではない。F006 が解消したかは再採点で確かめる。
- 進め方と型の適用(参照): rulebook・recipe・sample（形式の参考のみ）、cbt-policy、cbt-contracts、prj-overview を参照した。指摘の照合には onboarding.yml、publish.mjs、opr-index、CONTRIBUTING.md の「npm への公開」、package.json の engines、cbt-test-code の該当行を使った。「未作成」の確認のため bac-init と bac-register-lifecycle を読んだ。template は読んでいない。
- F001・F011: tmux ありの組の確認と、英語の組の `output_locale` が `en` であることを観測点に足した（onboarding.yml で確認）。
- F002: npm の承認の後の失敗を2行に分けた。承認と反映で止まり前の版が残る場合は P2 として同じ指定で再実行し、反映の後（provenance・導入・起票）は従来どおり P1 と hotfix にした。根拠は opr-index の「障害対応手順」と publish.mjs。
- F003・F010: 流し直しの成功は合格に数えず、publish.mjs が先へ進めても同じと書いた。道筋より前の段の失敗も、直した commit の新しい実行で決めると明記した（rulebook の「再実行で通ったテストは合格に数えない」に沿う）。
- F004・F005・F006: remote と AI provider 接続の重複を削り、表と箇条書きを圧縮した。本書を未作成とする記述が他文書に残るというメモの行は、他文書の更新事項なので削ってこの申し送りへ移した。
- F007・F009: 証跡に `init` の指定値を足した。公開時の環境に Node.js の前提（package.json の `engines` の `&gt;=22.17`）を足した。OS は `_UNDECIDED_` のまま。
- F008: publish.mjs は `--event push` の実行だけを関門に使うため、`windows-unit` を成功と読むという `_TODO_` の行は誤りとして削った。
- F012: 文書サイトの案内先の `_TODO_` は、cbt-contracts に行がまだ無いため残した。次の作業は QE が cbt-contracts に行を足し、本書の根拠の契約を差し替えること。
- 未作成の確認: bac-init と bac-register-lifecycle は今は存在するため、「未作成」の `_TODO_` の行を削った。各 BAC-01 の C-01 を根拠の契約に足し、`based_on` にも両 ID を足した。合格は BAC の受入の合格に数えないと明記した。両文書はどちらも draft で未試行。
- cbt-policy の「代役と環境」と cbt-contracts の「対象外と担保先」に、cbt-smoke を未作成とする記述が残っている。QE が更新する（本タスクでは他文書を変えていない）。
- 判断が要る指摘（提案）: CONTRIBUTING.md の「npm への公開」は、失敗した検査を流し直して成功させれば再開できると書いている。テストの関門では元の失敗を合格に数えないことを、CONTRIBUTING.md にも書くかを決める。
- 型の気づき: specdojo:cbt-smoke-rulebook の「道筋の列」は、テストの置き場に最上位の `describe` の名前を必須としている。本題材の道筋は workflow のジョブ、公開の道具、人の手順で、`describe` を持たない。直し方の案は、テストコードでない道筋には workflow のジョブ名や道具の段を書けるようにすること。
- 適用外の検証: `npm run validate:catalog`（成果物の変更は cli リポジトリの docs/ja/product/ だけで、docs/ja/projects/ に及ばない）
- 適用外の検証: `npm run validate:history-links`（履歴ファイル（個票・plan・result）を変更していない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T07:25:54.867Z に再開

## 4. 進め方と型の適用

fully-guided で、rulebook と recipe を基準に既存の成果物を磨き込んだ。sample は形式の参考に限り、template は読んでいない。ほかに `cbt-policy`、`cbt-contracts`、`prj-overview` を参照した。指摘の照合には `onboarding.yml`、`publish.mjs`、`opr-index`、`CONTRIBUTING.md` の「npm への公開」、`package.json` の `engines`、`cbt-test-code` の該当行を使った。「未作成」の確認のため `bac-init` と `bac-register-lifecycle` を読んだ。
