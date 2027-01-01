---
specdojo:
  id: prj-0001:xer-t-full-docs-vqzy-20270101t061433z-fe6aef91
  type: exec-result
  task_id: T-FULL-DOCS-VQZY
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-VQZY/20270101T061433Z-fe6aef91/plan.md
  started_at: "2027-01-01T06:14:47.521Z"
  completed_at: "2027-01-01T07:35:24.689Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/bps-init-optional.md
---

# Edit Result

## 1. 実施内容

- `bps-init-optional.md` について、grade の指摘 13 件のうち F001・F002・F006〜F013 の 10 件を直しました。
- F003・F004・F005 は、他の文書の修正か判断が必要なため直さず、申し送りました。
- 指摘は cli の実装と `command-reference-setup` に照らして確かめています。
- 対象文書への `prettier` と `markdownlint` は通りました。runner が実行した検査に失敗はなく、変更内容により対象外となった検査は実行されていません。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/bps-init-optional.md`: 次の指摘に対応して、該当する行と段落を直しました。委譲の要否の入力条件（F001）、provider の選択と配置する範囲の関係（F002・F006・F010）、`package.json` を扱えない場合（F007）、既存の agent 名簿・実行既定値の扱い（F008）、参照している実装のパス（F009）、受入観点（F011）、章番号だけの章参照（F012）、分かりにくい用語（F013）が対象です。受入観点には「稼働構成あり」の行を追加し、「カタログと登録簿」の行は「カタログ」に改めました。

## 3. 申し送り

- 判断が要る指摘 F003: `cdfd-project-config` の「適用範囲」は事前確認（dry-run）を対象外とする一方、同書の `P-01-02` の行と `bps-init-required` は事前確認を扱う。本書の `S-02`・出力・受入観点は残した。CDFD の適用範囲をどちらにそろえるか決める。
- 未修正 F004（対象外の文書）: `dct-business-model-bps.yaml` の `bps-init-optional` の `overview` は「P-01-01〜03」だが、本書と CDFD は `P-01-04`・`P-01-05` も扱う。カタログ側を「P-01-01〜05 の条件付きの部分」に直す案。
- 未修正 F005（対象外の文書）: `sf-index` が参照する本書の `U-04` は存在しない。`sf-index` 側の該当の一文を、開発環境配置は両 BPS の対象外とする記述に直す案。
- CDFD と現行実装の食い違い: `cdfd-project-config` の `P-01-03` は provider なしなら起動せず、`E-01-03` は既存の名簿を上書きせずスキップとする。実装と `command-reference-setup` では、provider なしでも新規は定義と名簿を置き、委譲を指定すると既存の名簿・実行既定値に不足分を足す。本書は後者に合わせたので、CDFD の追随を検討する。
- 本書の `E-01`（配布原本に executor・reporter の定義がなければ停止）は、`src/init/exec-settings.ts` では停止せず割り当てを省くだけに見える。CDFD の `E-01-04` と同じ内容のため本文は変えていない。実装を直すか仕様を直すか判断する。
- 参照範囲の補足: 指摘の照合のため、plan の宣言外の `cli` の `src/init/`・`src/shared/provider-scaffold.ts`・`templates/init-exec-defaults.yaml`・`command-reference-setup`・`cdfd-project-config`・`sf-index`・`bps-init-required` を読み取りだけで参照した。
- 進め方と型の適用: 既存の章構成と ID を保ち、該当する行と段落だけを直した。rulebook は `bps-rulebook` を読み、sample と recipe は形式を新たに決める箇所がなかったため読んでいない。受入観点には「稼働構成あり」の行を 1 つ足し、「カタログと登録簿」は「カタログ」に改めた。
- 型の気づき: なし
- 適用外の検証: `npx specdojo catalog validate`（executor の変更は cli の product 文書だけで、docs/ja/projects/ 配下の成果物は変更していない）
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T07:32:39.501Z に再開

## 4. 進め方と型の適用

fully-guided の磨き込みとして、既存の章構成と ID を保ち、指摘に該当する行と段落だけを直しました。rulebook は `bps-rulebook` を読みました。recipe と sample は、形式を新たに決める箇所がなかったため読んでいません。指摘の照合のため、plan の宣言外である `cli` の `src/init/`、`src/shared/provider-scaffold.ts`、`templates/init-exec-defaults.yaml`、`command-reference-setup`、`cdfd-project-config`、`sf-index`、`bps-init-required` を読み取り専用で参照しました。CDFD と現行実装が食い違う provider なしの場合と既存の名簿の扱いは、本書を現行実装と `command-reference-setup` に合わせました。未解消の F003 は CDFD の適用範囲をどちらにそろえるかの判断が必要です。F004 は `dct-business-model-bps.yaml` 側、F005 は `sf-index` 側の修正が必要で、次の対応は申し送りに記載しています。
