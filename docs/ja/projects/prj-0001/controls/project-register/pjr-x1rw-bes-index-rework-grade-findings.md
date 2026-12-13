---
specdojo:
  id: prj-0001:pjr-x1rw-bes-index-rework-grade-findings
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-11-15T11:12:24Z"
  completed_at: "2026-12-13T05:13:16Z"
  conclusion: PO の範囲の承認（図のプロセス領域に従う）を記録し、範囲とカタログの書き方を直した。残る ARC・QE の確認は確定の段で扱う
  commit_type: docs
  commit_scope: bes
  approach: fully-guided
  targets:
    - bes-index
---

# PJR-X1RW bes-index を grade の指摘で手直しする（イベントからのテストの網羅）

## 1. 概要

最新の grade の指摘を取り込み、テスト設計の入口としての網羅の確認を本文に足す

## 2. 入力

- kata-wave-1 の確定（T-KATA-WAVE-1-bes-index-140）で差し戻した（indie が 2026-11-15 に判断、PJR-TN43）。grade は needs-work 86 点で完了条件 2/4
- 主な指摘: イベントからテスト設計を網羅できるかを確かめた記録がない（DC-004）。事実データとデータモデルの照合（DC-003）は PJR-AK5V の留保として残す
- 2026-11-16 の再 grade は needs-work だった（結果は対応結果と `docs/ja/projects/prj-0001/execution/grade/results/bes-index.yaml`）。利用者は、close せず同じ項目に次の回の完了条件を足し、0.8.0 のリリースの後に流し直すことを選んだ（2026-11-16）

## 3. 完了条件

- 各起点イベントについて、テスト設計で網羅を確かめる観点（発生条件・境界・詳細化の対応）を本文に示し、網羅を確かめた結果を記録している。
- 仮置きの詳細化の対応（`bes-routine-due` と P-14 など）を、テストの観点からどう確かめるかが分かる。
- 本文に書いた人間の PO の判断と、期限付きの留保（追跡先の PJR）を消さずに保っている。
- 成果物の `status` は `draft` のまま変えない（確定は人が T-KATA-WAVE-1 の 140 で行う）。
- 直した後に `grade run --target deliverable` で grade し直し、成果物カタログの完了条件をすべて満たす（留保の範囲だけが未充足として残る場合は、その理由を対応結果に書く）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果に書いている。pipeline では報告の `handoff` にも書く。
- `npm run lint:md`・`npm run lint:fm`・`npm run validate:catalog` と親の検証が通っている。
- 次の回（2026-11-16 の再 grade の指摘を取り込む回、0.8.0 の後）: `docs/ja/projects/prj-0001/execution/grade/results/bes-index.yaml` の未解消の指摘（major を優先）と未達の完了条件を取り込んで直し、作業内容の表を実績に合わせる。再 grade（`grade run --target deliverable`）は orchestrator が流すため、executor は理由をメモに書いてその行を open のまま残す。

- 2026-12-13 の回（PO の範囲の承認を取り込む回）: 利用者（indie、PO）は 2026-12-13 に、bes-index の範囲を「14 という数」ではなく「概念データフロー図（`cdfd-overview`）のプロセス領域に従う（2026-12-13 時点で 14 領域）」という決め方として承認した。領域を増やすことは、図の変更としてそのつど PO が判断する。次をすべて満たす。
  - `cli:docs/ja/product/010-business-specs/030-business-model/bes-index.md` の未決事項の表の「一覧の範囲」の行を、数を固定しない書き方（範囲は図のプロセス領域に従い、2026-12-13 時点で 14 領域。領域の追加は図の変更として PO が判断し、本書は見直しの契機の記述に従って照らし直す）に改める。冒頭の範囲の記述も、数を固定したと読めないように合わせる。
  - 同じ表の「PO・QE の確認証跡」の行に、上の PO の承認（2026-12-13、indie）を記録する。QE のカバレッジの確認は実施済みとせず、未実施のまま残す。
  - `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-business-model-bes.yaml` の `bes-index` の `overview` と冒頭のコメントにある「10」の領域の記述を、図のプロセス領域に従う書き方に直し、bes-index の「成果物カタログとの範囲の差」の行を解消済みにする。カタログのほかの項目は変えない。
  - 成果物の `status` は `draft` のまま変えない。`npm run lint:md`・`npm run lint:fm`・`npm run validate:catalog` と親の検証が通る。再 grade は orchestrator が流すため、executor は作業内容の表のその行を open のまま残す。

## 4. 作業内容

| No  | 作業                                                                     | 担当                  | 状態 | メモ                                                                           |
| --- | ------------------------------------------------------------------------ | --------------------- | ---- | ------------------------------------------------------------------------------ |
| 1   | 最新の grade の指摘を取り込み、テストの網羅の確認を足す                  | ARC                   | done | executor が実施（対応結果を参照）                                              |
| 2   | grade し直して結果を書く                                                 | ARC                   | done | 2026-11-16 orchestrator が grade（needs-work 94 点）                           |
| 3   | 2026-11-16 の再 grade の指摘を取り込んで直す（次の回）                   | ARC                   | done | 2026-11-17 executor が実施（対応結果の次の回を参照）                           |
| 4   | 直した後に grade し直して結果を書く（次の回）                            | ARC                   | done | 2026-11-17 needs-work 90、2026-12-13（P003）needs-work 87。PO・QE の証跡が残る |
| 5   | 2026-12-13 の回: PO の範囲の承認の記録と、範囲・カタログの書き方の手直し | ARC                   | done | executor が実施（cli feature/kata ad92123・prj-0001 b39dfb0f）                 |
| 6   | 2026-12-13 の回の後に grade し直して結果を書く                           | specdojo-orchestrator | done | needs-work 85、DC-002（PO）を満たした。未達は DC-003 ARC・DC-004 QE            |

## 5. 対応結果

- 実施内容: [[prj-0001:bes-index]] に「網羅の確認」の章を足し、16 行それぞれに不成立の典型・境界・詳細化の対応の確かめ方と照合の結果を示した。照合は ARC が 2026-11-16 に、`cdfd-overview` の 2026-11-03 の版（コミット `dbe099f29`）と行った。14 領域すべてに対応し、ID 16 件は形式違反・重複ともに 0 件。
- grade の指摘への対応: 人間の PO の留保の承認（2026-11-15、PJR-AK5V）を「未決事項と承認条件」の冒頭 1 か所にまとめ、各論点は「留保」と記して内容・担当・時期を残した。PM の追跡の担当と確認の時点を足した。`bes-task-execution-requested` と `bes-task-ready-selected` の発生時点・回数の違いを詳細化の章に書いた。一覧の更新の担当と契機を足した。結びの条件を、済んだ承認と残る前提（カタログとの範囲の差、QE の確認、人間の確定）に分けた。
- 迷った点と決めた内容: 成果物カタログの概要が 10 領域と記す件は、PO が承認した 14 領域を正として本書に論点を残し、カタログは本タスクの対象外なので直していない。QE の確認と事実データとデータモデルの照合は executor が代わりに済ませたことにせず、論点として残した。`status` は `draft` のまま。
- 残課題: `dct-business-model-bes.yaml` の `bes-index` の概要とコメントを 14 領域に直す。QE が「網羅の確認」を確かめる。`bes-task-ready-selected` の「上位の一覧は未作成」の記述と双方向の参照を直す。`grade run --target deliverable` での grade のやり直しは runner の段で行う。

再 grade の結果（2026-11-16、orchestrator が `grade run --target deliverable` で実行）:

- 判定は needs-work、94 点（前回は 86 点・指摘 12 件）。指摘は 4 件（major 1・minor 3）。
- 完了条件の判定は 4 件中 2 件を満たす（未達: DC-003・DC-004）。
- major の指摘:
  - F004（vp-qe-done-criteria）: 宣言された完了条件が満たされたとマークする前に、ソースドメインのマッピング、PO のスコープ承認、および QE のカバレッジチェックを確認するレビューのエビデンスを追加してください。
- 結果の正本は `docs/ja/projects/prj-0001/execution/grade/results/bes-index.yaml`。

次の回の対応（2026-11-17、executor が実施）:

- F004（major）と DC-004: 未達の理由だった「未作成の個別仕様 2 件の観点の先送り」を解消するため、「網羅の確認」の `bes-derived-content-requested` に系統ごとの成立・不成立の確かめ方を、`bes-cycle-arrived` に到来の場合分けと、`bes-routine-due` との対応が確かめられた場合・否定された場合それぞれの数え方を書いた。個別仕様に残る点（系統の重なりの数え方、対応の確定）を照合の結果に分けて示した。
- F002: `bes-task-ready-selected` の現行の本文は本書と対応行を参照しており、双方向の参照は設定済みだった。詳細化の章にその確認を記した。
- 迷った点と決めた内容: QE による確認は executor が代わりに済ませたことにせず、「未決事項と承認条件」の論点のまま残した（確認の主体を偽らないため）。F003（事実データとデータモデルの照合）は宣言された参照範囲にデータモデルがなく照合できないため、PJR-AK5V の留保のまま残した。F001（カタログの 10 領域の記述）は本タスクの対象が `bes-index` だけで、カタログを直せないため論点のまま残した。人間の PO の判断と留保の記述は消していない。`status` は `draft` のまま。
- 残課題: `dct-business-model-bes.yaml` の `bes-index` のコメントと概要を 14 領域に直す（別の項目で BA が行う）。QE が「網羅の確認」を確かめる。事実データの照合を ARC が行う。DC-003・DC-004 はこれらの留保と QE の確認が済むまで未充足として残る見込み。再 grade（作業内容の No 4）は orchestrator が流す。

2 回目の再 grade の結果（2026-11-17、orchestrator が `grade run --target deliverable --by sol-review-executor` で実行）: needs-work、90 点。指摘は 7 件（major 1・minor 6）。完了条件は 4 件中 2 件（DC-003 ARC・DC-004 QE が未達）。major の F005 は、元の領域との対応付け、PO の範囲の承認、QE の網羅の確認のレビューの証跡を求める。結果の正本は `docs/ja/projects/prj-0001/execution/grade/results/bes-index.yaml`。

2026-12-13 の再 grade（PJR-P003 の確定の作業、orchestrator、sol-review-executor）: needs-work 87、完了条件 4 件中 1 件（未達 DC-002 PO・DC-003 ARC・DC-004 QE）、major 1（F014: PO のスコープ承認・QE の網羅の確認の証跡）。BPS の欠けと PO・QE の承認の証跡は executor の手直しで解けないため、次の回は流さず、確定の段（T-KATA-WAVE-1-bes-index-140）とともに利用者の判断に回す。

2026-12-13 の回（PO の範囲の承認を取り込む回）:

- 実施内容（executor、cli `feature/kata` の ad92123、prj-0001 の b39dfb0f）: bes-index の冒頭と「一覧の範囲」の行を、範囲は概念データフロー図のプロセス領域に従う（2026-12-13 時点で 14 領域）書き方にした。「PO・QE の確認証跡」の行に PO（indie）の承認（2026-12-13）を記録し、QE の確認は未実施のまま残した。成果物カタログ `dct-business-model-bes.yaml` の `bes-index` の概要と冒頭のコメントの「10」を、図に従う書き方に直し、「成果物カタログとの範囲の差」の行を解消済みにした。`status` は `draft` のまま。
- 再 grade（orchestrator、2026-12-13、`feature/kata` の内容を in-place で grade、sol-review-executor、run x1rw-regrade-20261213）: needs-work 85。完了条件は 4 件中 2 件（DC-002 PO が満たされた。未達は DC-003 ARC・DC-004 QE）。major は 1 件（F012: 元の領域との対応付けと QE の網羅の確認の証跡）、minor 15 件。運用の記述の比率は 17%。
- 利用者の判断（2026-12-13、indie）: 手直しの作業はここで終える。残る ARC・QE の確認は executor の手直しでは解けないため、確定の段（T-KATA-WAVE-1-bes-index-140）は QE の確認と PJR-AK5V の留保が済むまで保留する。

## 6. 関連ドキュメント

- [[prj-0001:pjr-tn43-user-decisions-pending]]
