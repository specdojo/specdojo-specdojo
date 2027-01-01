---
specdojo:
  id: prj-0001:xer-t-full-docs-vxfy-20270101t100149z-e638bfc6
  type: exec-result
  task_id: T-FULL-DOCS-VXFY
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-VXFY/20270101T100149Z-e638bfc6/plan.md
  started_at: "2027-01-01T10:02:02.181Z"
  completed_at: "2027-01-01T10:25:47.864Z"
  agent: sol-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/bps-init-optional.md
---

# Edit Result

## 1. 実施内容

- `bps-init-optional` の major 指摘 3 件（F001・F007・F009）に対応した。`E-01` の停止は現行実装にないため未実装の要求と明示し、現行の継続動作と判断の論点を新設の「未決事項」`U-01` に記載して、`E-01` の受入判定は保留とした。
- minor 指摘は F008（今回の入力で決める条件と、稼働構成から引き継ぐ置き場の区別）と F005（重複文の削除）を直した。
- F002・F003・F004 は対象を変えず、相手側の文書の修正として申し送る。F006 の分量超過は残る。
- `E-01` の停止を実装するか現行の継続を採るかは、判断が要る指摘として残る。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/bps-init-optional.md`: `E-01` の停止を未実装の要求と明示し、現行の継続動作と判断の論点を新設の「未決事項」`U-01` に記載して、`E-01` の受入判定を保留とした。再実施の説明では、今回の入力で決める導入条件と稼働構成から引き継ぐ置き場を区別した。重複していた 1 文を削除した。

## 3. 申し送り

- 判断が要る指摘（F001・F007・F009、`U-01`）: 配布原本に通常の executor・reporter の定義がないとき、停止を実装するか、現行の継続を採るか。停止は cli の commit 1e490040（PJR-CFMZ）より前の `src/init/init.ts` にあり、`src/init/exec-settings.ts` への移行で消えた。commit の説明に停止をやめる旨の記載はない。`cdfd-project-config` の `E-01-04` と `bac-init` の C-17・C-21 は停止を前提とする。停止を採るなら実装の修正を起票し、継続を採るなら 3 文書を現行に合わせる。`bac-init` の `_TODO_` は処理の有無の確認を ARC に求めており、今回の確認で処理がないことが分かった。
- F002（対象は変更せず）: `cdfd-project-config` は「適用範囲」で事前確認（dry-run）を対象外とする一方、`P-01-02` の行では事前確認だけで終える経路を定めており、CDFD 内で割れている。案: CDFD の対象外から初期化の事前確認を除く。
- F003（対象は変更せず）: 成果物カタログ `dct-business-model-bps.yaml` の `bps-init-optional` の overview が「P-01-01〜03」となっている。CDFD は `P-01-04`・`P-01-05` も定義し、本書もそれを扱う。案: 「P-01-01〜05 の条件付きの部分」に直す。
- F004（対象は変更せず）: `sf-index` が、本書にない `U-04` を開発環境配置の境界の制限として参照している。案: `U-04` への参照をやめ、`cdfd-project-config` の適用範囲と本書の「対象外」を参照する。今回新設した `U-01` は別の論点である。
- F006（未解消）: 分量の指摘は残る。重複文を 1 つ削ったが、major の解消に「未決事項」の章を加えた。残りは判断に要る条件・例外・受入観点とみて、長さだけを理由には削らなかった。
- 追加の気づき（未反映）: `src/init/init.ts` の `assertExecSettingsEditable` は、既存の agent 名簿・実行既定値を読めないか追記できないとき、何も書く前に停止する。本書の例外表にはこの経路がない。今回の finding の対象外のため加えていない。次の改訂で例外と受入観点に足すかを検討する。
- 進め方と型の適用: rulebook を構造の基準とし、recipe と sample は形式の確認だけに使った。「未決事項」の章は rulebook の条件付き要件（未決事項がある場合だけ置く）に従って加えた。「ほかの文書と食い違う指摘は両方の文書と実装を読む」というフェーズ指示に従い、`bps-init-required`・`cdfd-project-config`・`bac-init`・`sf-index` の該当箇所と cli の `src/init`・`src/shared`・`templates` を読み取り専用で参照した。
- 型の気づき: なし

## 4. 進め方と型の適用

rulebook を構造の基準とし、recipe と sample は形式の確認だけに使った。「未決事項」の章は、未決事項がある場合だけ置くという rulebook の条件付き要件に従って加えた。ほかの文書と食い違う指摘は両方の文書と実装を読むというフェーズ指示に従い、`bps-init-required`・`cdfd-project-config`・`bac-init`・`sf-index` の該当箇所と、cli の `src/init`・`src/shared`・`templates` を読み取り専用で参照した。
