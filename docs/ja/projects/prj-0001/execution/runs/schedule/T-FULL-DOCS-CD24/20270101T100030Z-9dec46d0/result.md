---
specdojo:
  id: prj-0001:xer-t-full-docs-cd24-20270101t100030z-9dec46d0
  type: exec-result
  task_id: T-FULL-DOCS-CD24
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-CD24/20270101T100030Z-9dec46d0/plan.md
  started_at: "2027-01-01T10:00:43.812Z"
  completed_at: "2027-01-01T10:05:58.448Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/bps-init-required.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/010-business-specs/030-business-model/bps-init-required.md` の 1 ファイルだけを編集し、major の指摘 F001 と minor の指摘 F004 を本文に反映した。
- F001 は、実装（`src/init/init.ts`、`src/init/exec-settings.ts`）と現在の `bps-init-optional` に照らして確かめた。provider なしの新規導入でも、全 provider の定義・agent 名簿・実行既定値を置くのが正しいと判断した。
- F002 と、F001 のうち CDFD 側の食い違いは、相手の文書の直しとして申し送った。F003（note）は直していない。
- 対象文書の整形と markdownlint は通った。親 runner の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` も通った。変更の種類に当たらない検査は `not_applicable` である。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/bps-init-required.md`: F001 への対応として、`S-04` の経路の説明と受入観点の用語をそろえた。F004 への対応として、出力の表に agent 名簿と実行既定値の行を足し、provider 雛形の確定条件、`S-04` の完了条件、既定の導入条件の期待成果と記録にも反映した。

## 3. 申し送り

- F001 の残り（相手の文書 `cdfd-project-config`）: 「プロジェクト初期セットアップ（P-01）」の `P-01-03` は、開始条件を「provider が 1 つ以上選ばれている」、必須区分を「provider なしなら起動せず」とし、図の説明も「provider 選択時は 9〜13」としている。実装と両 BPS では、稼働構成のない新規導入なら provider なしでも全 provider の定義・agent 名簿・実行既定値を置く。直し方の案: 新規導入では provider の選択によらず `P-01-03` を行い、起動入口・仕事の割り当て・自動選択の対象だけを選んだ provider に限る（なしなら作らない）と書き、完了条件・必須区分・図の説明をそろえる。
- F002（相手の文書 `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-business-model-bps.yaml`）: `bps-init-required` の `overview` の範囲 `P-01-01〜03` に、本文と CDFD にある初期構成確認・記録（`P-01-05`）を足す。`bps-init-optional` の `overview` も `P-01-01〜03` のままで、本文が扱う `P-01-04`・`P-01-05` が入っていないため、合わせて直す。
- F003（note、未対応）: 本文の長さが sample の 1.78 倍という指摘は直していない。この段は言い回しを変えない指示で、長さの主因は対話の入口の段と、現在のブランチによる経路の違いという、開始可否と再開の判断に要る記述である。F004 の出力の行を足したため、本文は少し長くなった。減らす場合は、対話の入口の表を別の正本へ移すかどうかの判断が要る。
- 型の気づき: なし
- 作業用の `tmp/fix-cd24.py` は、実行も削除も許可されず、project の worktree の `tmp/` に残っている。`.gitignore` の対象で commit には入らない。不要なので削除してよい。

## 4. 進め方と型の適用

指摘は実装と現在の `bps-init-optional` に照らして確かめ、対象文書を正しいほうに合わせた。F001 と F004 は対象文書の該当箇所を直して対応した。F001 で残る `cdfd-project-config` の食い違いと、F002 の成果物カタログの範囲説明は、対象の外の文書にあるため変えず、直し方を申し送った。F003（長さの指摘）は直していない。この段は言い回しを変えない指示であり、長さの主因は対話の入口の段と、現在のブランチによる経路の違いという、開始可否と再開の判断に要る記述である。F004 の行を足したため本文は少し長くなった。rulebook、recipe、sample の読み込みと使い分けは、executor evidence に記録がない。型の気づきは、executor の申し送りでは「なし」である。
