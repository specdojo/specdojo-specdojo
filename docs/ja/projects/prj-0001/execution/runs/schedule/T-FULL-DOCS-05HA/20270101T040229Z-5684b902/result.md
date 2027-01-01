---
specdojo:
  id: prj-0001:xer-t-full-docs-05ha-20270101t040229z-5684b902
  type: exec-result
  task_id: T-FULL-DOCS-05HA
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-05HA/20270101T040229Z-5684b902/plan.md
  started_at: "2027-01-01T04:02:42.510Z"
  completed_at: "2027-01-01T04:09:23.686Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/090-operations/opr-incident-response.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/090-operations/opr-incident-response.md` の採点で残った指摘を直した。対応したのは F001〜F003、F005、F006、F009〜F014。
- F004・F008（手順の模擬が未実施）と F015（`_ASSUMPTION_` などの印）は、人の作業や判断が要るため残した。
- F007（分量の上限超過）は、正本の再掲を参照へ置き換えたが、他の指摘の追記があるため解消していない見込み。
- runner が実行した検査のうち、適用対象の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` は成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/090-operations/opr-incident-response.md`: quota の暫定措置を 1 か所にまとめて反映した（F001・F002・F010）。`exec release` の手順を `--by &lt;人&gt; --force` とその前提に直した（F003・F009）。引き上げ条件や block の説明にある正本の再掲は参照へ置き換える指摘（F005・F006）に対応し、用語と運用手順の指摘（F011〜F014）も直した。

## 3. 申し送り

- F004・F008: 手順の模擬は未実施で、本文の `_TODO_` を残した。`OPS` が本書を `ready` にする前に実施して記録する。
- F015: `_ASSUMPTION_` と `_TODO_` は、人が確定するまで残す。
- F007: 大きさの指標（sample の 1.5 倍以内）は未解消の見込み。F002・F003・F012〜F014 の追記で手順が増えたため、これ以上の削減は見送った。
- F002・F010 の補足: `exec cycle` も期限の来た延期の再開（`--due`）を含むため、quota の暫定措置で流さない対象に入れた。`opd-incident-response` の暫定措置は `exec cycle` に触れていないので、方針側にも書くかは `OPS` が確認する。
- F014: `--stale-after` の変更の承認者は `opr-index` の共通の承認段階に合わせて `PO` とした。実施条件・完了条件・ロールバック条件の文言は `OPS` が確認する。
- 型の気づき: なし

## 4. 進め方と型の適用

指摘は実装や正本に照らしてから直した。F003・F009 の `exec release` の条件は、実装の `canReleaseTask` と exec運用ガイドで確認した。quota の暫定措置は 1 か所にまとめ、正本の再掲は参照へ置き換える方針で直した。模擬の実施や人の確定が要る `_TODO_` と `_ASSUMPTION_` の印は残した。分量は、指摘対応の追記で手順が増えたため、これ以上の削減を見送った。型の気づきはなし。
