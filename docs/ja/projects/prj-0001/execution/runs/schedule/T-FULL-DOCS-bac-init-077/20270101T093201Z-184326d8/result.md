---
specdojo:
  id: prj-0001:xer-t-full-docs-bac-init-077-20270101t093201z-184326d8
  type: exec-result
  task_id: T-FULL-DOCS-bac-init-077
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-bac-init-077/20270101T093201Z-184326d8/plan.md
  started_at: "2027-01-01T09:32:15.166Z"
  completed_at: "2027-01-01T09:50:52.537Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-init.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-init.md` だけを変更した（39 行追加、40 行削除）。
- major の F003・F004 は、`bps-init-optional` の `S-04`・`E-02` と `src/init/exec-settings.ts` に合わせ、C-19 を不足分の追記へ改めて解消した。
- major の F014（未解決の `_ASSUMPTION_`）は、`PO` が本書を承認するときに確定する印のため残した。
- minor は F001・F002・F005〜F007・F009〜F013 を反映した。F008（大きさの指標）は、解消済みの論点 3 行と重複の削除にとどめた。
- BPS と実装が一致した `_UNDECIDED_` 3 件（配置の範囲、既存設定への追記、再実施で補う範囲）を、メモから外した。
- runner の検査は、適用対象の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` がすべて passed。それ以外は変更の種類により `not_applicable` だった。executor が対象ファイルに流した prettier と markdownlint も passed。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-init.md`: C-19 の期待結果を、既存の名簿・実行の設定への不足分の追記に改めた。grade の minor 指摘（F001・F002・F005〜F007・F009〜F013）を反映し、ケース C-22 と判定の行を足した。解消済みの `_UNDECIDED_` 3 件と、期待結果で重複していた受入保留の説明を削った。

## 3. 申し送り

- 進め方と型の適用: rulebook・recipe・sample（`bac-rulebook`・`bac-recipe`・`bac-sample`）を読み、rulebook を構造の基準とした。sample は形式の参照だけに使った。食い違いの確かめには、両 BPS と `src/init/init.ts`・`src/init/exec-settings.ts`・`src/shared/provider-scaffold.ts` を読んだ（このフェーズの指示による）。
- 削除の根拠: メモの `_UNDECIDED_` 3 件を外した。(1) 新規導入の配置の範囲は、両 BPS の `S-04` と実装が全 provider で一致する。(2) 既存の名簿・実行の設定は、`bps-init-optional` の `S-04` と実装が不足分の追記で一致する。(3) 再実施で補う範囲は、`bps-init-optional` の「処理」が、委譲を指定しない再実施では補わず `P-12` で扱うと定め、実装とも一致する。期待結果にあった受入の保留の説明は、ケースの印とメモに重複するため削った。
- 承認時の確認: 外した 3 件は `ARC`・`PO` を判断者としていた。根拠の両 BPS は `draft` のため、`PO` は BPS と本書を承認するときに、この 3 点の扱いを併せて確かめる。
- 判断が要る指摘（F014）: 役割の分担の `_ASSUMPTION_` は、`PO` が本書を承認するときに確定するため残した。
- 未解決（C-17）: 配布原本に executor か reporter の定義がないときに停止する処理は、読んだ範囲の `src/init/exec-settings.ts` にない（`agentPair` は `undefined` を返し、割り当てから外して続ける）。`bps-init-optional` の `E-01` は停止を定めているため、`ARC` が処理の有無を確かめ、なければ実装の修正を起票する。それまで C-17 と C-21 の判定は保留とした。
- F008（minor、大きさの指標）: 論点 3 行と重複を削ったが、指摘に応じてケース C-22 と判定の行を足したため、sample との比は測り直していない。判断に要る条件を落とさないよう、これ以上は削らなかった。
- 後片付け: 権限で実行も削除もできなかった未使用の編集スクリプトが `project/tmp/edit-bac-init.mjs` に残っている（commit の対象外）。
- 型の気づき: なし

## 4. 進め方と型の適用

`bac-rulebook`・`bac-recipe`・`bac-sample` を読み、rulebook を構造の基準とし、sample は形式の参照だけに使った。ほかの文書と食い違う指摘は、plan のフェーズの指示に従い、両 BPS と `src/init/init.ts`・`src/init/exec-settings.ts`・`src/shared/provider-scaffold.ts` を読んで確かめた。既存の記述の削除は、解消済みの `_UNDECIDED_` 3 件と重複する受入保留の説明に限った。根拠は申し送りに記載のとおり。F014 の `_ASSUMPTION_` と C-17・C-21 の判定保留は、人の判断や実装の確認が要るため、未解消のまま残した。型の気づき: なし。
