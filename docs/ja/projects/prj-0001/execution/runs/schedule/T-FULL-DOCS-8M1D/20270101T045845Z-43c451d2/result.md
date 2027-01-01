---
specdojo:
  id: prj-0001:xer-t-full-docs-8m1d-20270101t045845z-43c451d2
  type: exec-result
  task_id: T-FULL-DOCS-8M1D
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-8M1D/20270101T045845Z-43c451d2/plan.md
  started_at: "2027-01-01T04:58:58.509Z"
  completed_at: "2027-01-01T07:30:06.831Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - prj-0001:prj-fact-ledger
---

# Edit Result

## 1. 実施内容

- 事実の台帳の指摘を直した。major の F006・F007 と、minor の F001〜F004、F008〜F010 に対応した。
- note の F005（本文の分量が sample より大きい）は直していない。出どころを文書ごとに分けたため、分量は少し増えた。
- 対象成果物の `status` は `draft` のままである。
- 整形と `npx specdojo catalog validate --project prj-0001` は成功した。カタログ検証の WARN は未作成の文書と廃止した文書への参照で、今回の変更とは関係しない。runner が実行した検査のうち適用対象のものはすべて成功した。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/020-project-definition/prj-fact-ledger.md`: 出どころ S-14 を文書ごと（S-14、S-16〜S-23）に分けて章を示し、事実の行の出どころを付け替えた（F006・F007）。章が確かめられたため M-19 を解消した（F002・F009）。正本に照らして M-12 を解消し、F-17 の食い違いの注記を外した（F003）。M-18 に起案の PM と承認の PO を書き、期限だけを未決とした（F004）。M-17 に論点・候補・推奨を足した（F001）。S-01 の 3 文書に章を添えた（F008）。自動で終える条件を新しい行 F-48 に分けた（F010）。

## 3. 申し送り

- `M-17` の候補と推奨（スコープの「初期公開に含めるもの」の全部を推奨）は、指摘に応じて executor が書いた案で、決定ではない。PO の判断が要る。
- `F005`（note、本文が sample より大きい）は直していない。出どころを文書ごとに分けたので、分量は少し増えた。
- `S-02` と `S-11` も章を示していない。今回の指摘の対象外なので変えていない。次の手直しで章を添えるとよい。
- 作業用の `tmp/fix_ledger.py`（未実行）は、削除のコマンドが許可されず残っている。`tmp/` は commit の対象外。
- 型の気づき: なし
- 適用外の検証: `npm run validate:history-links`（変更したのは事実の台帳だけで、履歴蓄積ファイルは変えていない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T07:26:01.230Z に再開

## 4. 進め方と型の適用

plan に展開された grade の指摘ごとに、該当する行を直した。F006・F007 の章は、各文書の見出しと該当箇所を検索して確かめた。F003 は正本の `ifx-cmd-github-cli.yaml` と `ifx-index.yaml` が `gh` を起動する側と書いていることに照らして、食い違いを解消した。`M-17` に足した候補と推奨は指摘に応じた案であり、決定ではない。PO の判断が要る。F005（note）は直していない。型の気づきはない。
