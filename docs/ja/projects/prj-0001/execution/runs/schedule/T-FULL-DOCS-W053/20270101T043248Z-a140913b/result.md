---
specdojo:
  id: prj-0001:xer-t-full-docs-w053-20270101t043248z-a140913b
  type: exec-result
  task_id: T-FULL-DOCS-W053
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-W053/20270101T043248Z-a140913b/plan.md
  started_at: "2027-01-01T04:33:04.006Z"
  completed_at: "2027-01-01T04:39:21.448Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/br-routine-action-routing.md
---

# Edit Result

## 1. 実施内容

- 対象のビジネスルール `br-routine-action-routing` について、採点の指摘 F001、F002、F004〜F006、F008〜F015 を本文に反映した。
- 残る指摘は3件である。F007（大きさ）は縮めたが、上限超えが残る見込みである。F003（成果物カタログ）は対象外の文書のため、F016（`U-01`）は判断が要るため、いずれも申し送る。
- `status` は `draft` のままである。親 runner が実行した検査のうち、適用対象となったものはすべて成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/br-routine-action-routing.md`: `R-06` に、統合せず作業場所に残った Run は Job を再実行せず、review をやり直して `R-07` を適用することを加えた。入力の表に review の判定と委譲先の終了を追加し、欠けた場合の扱いを書いて、表内の `E-01` の繰り返しを削った。`skip_when` を必須（`empty-output` または 0〜255 の終了コード）として判定の表に直し、指定がない場合の分岐を削った。旧 kind の説明を `PJR-78MQ` への1文に縮め、`br-review-verdict` への参照を追加した。command の全段と action の列の段を書き分け、ロック待ち超過で残る job run の状態と PM の対応を追記した。判定例は16件に組み直して番号を振り直し、不足していた分岐を加えた。

## 3. 申し送り

- 進め方と型の適用: `br-rulebook`、`br-recipe`、`br-sample` と `depends_on` の 2 文書を読んだ。指摘の確認には plan の指示に従い、`cli` の `routine.ts`、`job.ts` (`src/job` と `src/exec/run`)、`job-command.ts`、`job-sequence.ts`、`job-lock.ts`、`job.schema.yaml` を読んだ。`stsd-routine-run` と `br-review-verdict` は該当語の行を検索で確かめた。章の見出し、frontmatter、`R-` と `E-` の ID は変えていない。
- F001: `R-06` に、統合せず作業場所に残った Run は Job を再実行せず、review をやり直して `R-07` を適用することを加えた。根拠は現行の `job.ts` の読み取りで、実行して確かめてはいない。
- F002、F006: 入力の表に review の判定と委譲先の終了を加え、欠けた場合の扱いを書いた。表の `E-01` の繰り返しは削った。
- F004、F008、F009、F010、F012: `skip_when` を必須 (`empty-output` または 0〜255) とし、判定の表に直した。「指定がない場合」の分岐は削った。
- F005、F013、F014、F015: 旧 kind の説明は `PJR-78MQ` への 1 文にし、`br-review-verdict` への参照を加えた。「command の全段」と書き分け、ロック待ち超過で残る job run の状態と PM の対応を書いた。
- F011: 判定例を 16 件に組み直した (近い例は 1 行にまとめ、番号を振り直した)。終了コード指定の `skip_when`、`noop`、`partial` と `complete-with-findings`、`commit: true` だけの経路、`E-02`、`E-03`、review のやり直しを含む。
- F007 (残り): 空白と表の区切り行を除いた本文は、手元の概算で約 5,000 字 (直す前は 5,663 字) である。major の上限 (sample 1,786 字の 2.5 倍、約 4,465 字) を超えたままの見込みで、採点の道具では測っていない。これ以上削ると F002 と F011 で足した内容を落とすことになる。次の手は再採点で確かめ、必要なら判定例を絞るか、文書を分けるかを決めること。
- F003 (対象外の文書): `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-business-model-br.yaml` の `br-routine-action-routing` の `overview` が旧 kind のままである。案は「routine の action kind (`job` / `specdojo`) の委譲先・実行制御・段の結果区分を定義する」。
- 判断が要る指摘 F016: `U-01` (command の段を持つ Job の実行ロック待ちが超過した回を流し直すか) は ARC の判断が要るため、`_UNDECIDED_` と `_ASSUMPTION_` を残した。待つ Job が流れなかった場合の業務上の許容範囲を決めてから反映する。
- 型の気づき: `br-sample` (文書 ID `specdojo:br-sample`) は入力が 4 つの単一判定である。委譲先の振り分けのように分岐の多い BR は、判定例をそろえると大きさの指標 (sample 比) の上限を超えやすい。案は、分岐の多い題材の sample を足すか、大きさの指標で判定例の表の扱いを見直すこと。

## 4. 進め方と型の適用

参照した型は `br-rulebook`、`br-recipe`、`br-sample` で、`depends_on` の2文書も読んだ。指摘の確認には、plan の指摘修正の指示に従い、`cli` の実装（`routine.ts`、`job.ts`、`job-command.ts`、`job-sequence.ts`、`job-lock.ts`）と `job.schema.yaml` を読んだ。`stsd-routine-run` と `br-review-verdict` は、該当語の行を検索で確かめた。章の見出し、frontmatter、`R-` と `E-` の ID は変えていない。 削除・統合した記述は次のとおりである。入力の表の `E-01` の指定は `R-01` などとの重複のため削った。旧 kind の経緯の説明は `PJR-78MQ` への参照に縮めた。`skip_when` の指定がない場合の分岐は、job schema で必須のため削った。判定例は近い例を1行にまとめた。 F001 の追記は現行の `job.ts` の読み取りを根拠としており、実行して確かめてはいない。 未解消の指摘と次のアクションは次のとおりである。 - F007: 空白と表の区切り行を除いた本文は、executor の手元の概算で約 5,000 字（修正前は 5,663 字）である。major の上限（約 4,465 字）を超えたままの見込みで、採点の道具では測っていない。これ以上削ると F002 と F011 で足した内容が落ちる。再採点で確かめ、必要なら判定例を絞るか文書を分けるかを決める。 - F003: 直す先が成果物カタログ `dct-business-model-br.yaml` の `overview` で、対象外の文書のため変えていない。案は申し送りに記載した。 - F016: `U-01` は ARC の判断が要るため、`_UNDECIDED_` と `_ASSUMPTION_` を残した。待つ Job が流れなかった場合の業務上の許容範囲を決めてから反映する。
