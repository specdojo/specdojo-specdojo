---
specdojo:
  id: prj-0001:pjr-bdkr-kata-pre-confirm-fixes-4
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T01:39:51Z"
  due_on: null
  completed_at: "2026-12-28T07:04:17Z"
  conclusion: 型の見直しの指摘を直し、recipe・template・sample の宣言をそろえた（要る型は項目を省き、要らない型は not-needed。undecided は無くなった）。opr-index と影響調査の template は利用者に伺う。0.23.0 に入る。
  derived_from:
    - PJR-57RT
    - PJR-V3F0
    - PJR-SQNJ
  depends_on:
    - PJR-B1WJ
    - PJR-0RHH
  commit_type: fix
  commit_scope: kata
---

# PJR-BDKR 図の記法・プロジェクトの型の直しと、recipe・template の宣言をそろえる

## 1. 概要

Fable のレビューで見つかった直しと、recipe の要否の決定を、型の宣言と本文へ反映する。

## 2. 入力

- 由来: PJR-57RT・PJR-V3F0・PJR-SQNJ（Fable のレビュー）と、indie の決定（2026-12-28）
- indie の決定
  - R1: 型の確定を先にし、recipe が要る型は「要るが、まだ無い」（項目の省略）と宣言する。recipe は確定の後に作る
  - R2: 影響調査の 4 種・`sysd`・`dct`・`ccd-mermaid` の recipe は `not-needed` とする
  - R3: `sysd` は sample が無いまま確定し、sample は後で作る。宣言は「要るが、まだ無い」にする
  - R4: PJR-57RT の F-2 は、例と sample に合わせて決まりの 1 行を直す（案 A）
  - R5: 図の記法の型の `recipe`・`sample`・`template` は、すべて `not-needed` にそろえる（案 A）。先に、この欄を読む実装への影響を確かめる
- template は、rulebook と sample が確定した後に、無い型へ足す。足さないほうがよい型は PJR-SQNJ の対応結果にある
- 先に PJR-B1WJ と PJR-0RHH が同じ型を直す。その結果の上で直す
- 入れる版: 0.23.0

### 2.1. PJR-57RT の直すことの一覧の写し

確定の前に直すもの。

| ID  | ファイルと行                                                           | 今の内容                                                                                                                                                                                                                                                    | 直し方の案                                                                                                                                                                                                                                               |
| --- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F-1 | `cli:docs/ja/specdojo/rulebooks/cdfd-d2-rulebook.md` 132〜133 行       | 例の 2 本の線に class が無い。同じ rulebook の「本文要件」8 行目と「エッジ」は、各エッジに線の class を一つ付けると決めている                                                                                                                               | 例の `classes` に `flow_purchasing`・`flow_sales` を足し、2 本の線に `{ class: flow_purchasing }`・`{ class: flow_sales }` を付ける                                                                                                                      |
| F-2 | `cli:docs/ja/specdojo/rulebooks/cdfd-d2-sequence-rulebook.md` 74 行    | 委譲先のグループは「代表ノードと同じ表示ラベル（グループ名と領域 ID の範囲）」と決めている。全体概要の代表ノードは `在庫\nP-05〜P-06` だが、同じ rulebook の例（120 行）と `cdfd-sample`（143・252 行）は `在庫グループ\nP-05〜P-06` と書いている           | 案 A（お勧め）: 74 行を「グループ名に『グループ』を添え、領域 ID の範囲を書く」に直す。例・sample・Mermaid の例（`cdfd-mermaid-sequence-rulebook.md` 78 行）は直さなくてよい。案 B: 決まりを残し、例 2 か所と `cdfd-sample` 2 か所から「グループ」を取る |
| F-3 | `cli:docs/ja/specdojo/rulebooks/cdfd-mermaid-rulebook.md` 148 行       | 「D2 が図の中の凡例に載せる囲みの種類と使用線種を図直後の注記に書きます」「凡例用のノードは置きません」。D2 記法（`cdfd-d2-rulebook.md` 210 行）は図の中の凡例を禁じ、見本を全体概要の凡例の図に載せると決めている                                          | 理由の文を「Mermaid は線の色を付けないため、囲みの種類と使用線種を図直後の注記に書く」に直し、禁止を「各図の中に凡例用のノードを置かない（全体概要の『凡例（本プロダクト共通）』のサンプル図を除く）」に直す                                             |
| F-4 | `cli:docs/ja/specdojo/templates/cnd-template.md` 125 行                | 「範囲と経路・要素と境界・結合対象ごとの確認結果（一致・不一致・未判定と理由）を記入する」。`cnd-rulebook.md` の「検証・承認前の確認」は、不一致は直し、未確認と未判定だけを「メモ / 将来課題」に残すと決めており、`cnd-sample.md` にも確認結果の段落は無い | 125 行を「rulebook の『検証・承認前の確認』に従って照合し、不一致は直す。未確認・未判定の経路だけを、理由と後続作業の制限とともに『メモ / 将来課題』へ記入する」に直す                                                                                   |
| F-5 | `cli:docs/ja/specdojo/rulebooks/cxd-mermaid-rulebook.md` 36 行と 38 行 | Person は「四角 `[]`。業務ロールを短い日本語で表す」だけで、`👤` の決まりが無い。External も四角 `[]` で、色は必須でない                                                                                                                                    | 36 行に「`👤` と半角空白に続けて」を足し、38 行に「`👤` は付けない」を足す（`cnd-mermaid-rulebook.md` 37・40 行と同じ言い方）                                                                                                                            |

確定の後で直しても利用者が困らないもの（判定には入れていない）。

- `cli:docs/ja/specdojo/samples/cdfd-uc-sample.md` 194 行: 図直後の注記に使用線種が無い。`cdfd-d2-rulebook` の「凡例と可読性」は使用線種を書くと決めている。主の型 `cdfd-uc` の sample の直しで、対象の型の決まりは変わらない。
- `cnd-mermaid`・`cpd-mermaid`・`cxd-mermaid` は、標準の章構成（ファイル命名・ID規則、本文要件、記述ガイド）を使わず、独自の章の名前で書いている。内容は足りており、書く人は困らない。

### 2.2. PJR-V3F0 の直すことの一覧の写し

次の表は、「直してから確定」とした型の、直す場所と直し方の案を示す。パスは specdojo-cli のリポジトリの最上位からの相対である。

| No  | 型                          | 直す場所                                                                                        | 今の記述と困ること                                                                                                                                                                | 直し方の案                                                                                                                                  |
| --- | --------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `dct`                       | `docs/ja/specdojo/templates/dct-system-functions-template.yaml` の 22 行                        | `sf-index` に `rulebook: specdojo:sf-rulebook` を宣言している。`sf-rulebook` の 29 行は、一覧には `sf-index-rulebook` を当てると定める。plan が個別機能の型で一覧を書かせる       | `rulebook: specdojo:sf-index-rulebook` にする                                                                                               |
| 2   | `dct`                       | `docs/ja/specdojo/templates/dct-project-management-template.yaml` の 378 行と 390 行            | `instance_id_pattern` が `pr-{yyyy}-{mm}-{dd}`・`mm-{yyyy}-{mm}-{dd}` で、連番が無い。`pr`・`mm` の rulebook と命名標準は `pr-<yyyy-mm-dd>-<nn>`・`mm-<yyyy-mm-dd>-<nn>` と定める | `pr-{yyyy}-{mm}-{dd}-{nn}`・`mm-{yyyy}-{mm}-{dd}-{nn}` にする。384 行の `note` は「yyyy-mm-dd は報告期間の終了日、nn は同日内の連番」にする |
| 3   | `dct`                       | `docs/ja/specdojo/rulebooks/dct-rulebook.md` の 185 行                                          | 反復成果物の例が `pr-{yyyy}-{mm}-{dd}` で、No 2 と同じ食い違いを rulebook の例が持つ                                                                                              | 例を `pr-{yyyy}-{mm}-{dd}-{nn}` にする。`docs/specdojo/schemas/v1/dct.schema.yaml` の 292 行の説明の例もそろえる                            |
| 4   | `dct`                       | `docs/ja/specdojo/templates/dct-project-management-template.yaml` の 228 行                     | `pjr-entry` の `note` が「sequence は4桁連番」と書く。`pjr-rulebook` の ID は、数字と英字の 4 文字で連番ではない                                                                  | 「sequence は個票 ID の 4 文字（小文字）」にする。`dct-impact-analysis-template.yaml` の 125 行は、すでにこの書き方である                   |
| 5   | `pr`                        | `docs/ja/specdojo/samples/pr-sample.md` の 23〜25 行、33〜34 行、58〜59 行                      | 根拠 ID が `T-11`〜`T-15` である。`sch-rulebook` のタスク ID は `T-<TRACK>-<local_id>-<phase_suffix>`（例: `T-LAUNCH-prj-overview-010`）で、独自の連番に見える                    | schedule の形の ID に替える（例: `T-LAUNCH-br-stock-replenishment-010`）。5 件とも、同じ ID を完了事項・進行中事項と次期予定でそろえる      |
| 6   | `trc-requirements-to-specs` | `docs/ja/specdojo/rulebooks/trc-requirements-to-specs-rulebook.md` の frontmatter（7 行の前後） | `recipe` と `template` を省いている。型ガイドでは省略は「必要だが未整備」で、型の見直しの対象に数えられる。本文の「手で書く章はありません」と合わない                             | `recipe: not-needed` と `template: not-needed` を足す                                                                                       |

### 2.3. PJR-V3F0 の確定の後で直せる気づきの写し

確定を止めないが、次に型を直すときに拾うとよい食い違いである。

- `sac`: template の H1 は `_DELIVERABLE_NAME_` で、カタログの雛形の名前は「システム受入条件」である。rulebook の H1 の形 `# システム受入条件: <受入対象>` にするには、カタログの `name` を書き換える必要がある。
- `sac`: `dct-system-acceptance-criteria-template.yaml` の 25 行の `done_criteria` が「業務機能・非機能の受入条件が業務観点で」と書き、業務の成立条件を BAC に任せる rulebook の境界と言葉が合わない。
- `prj-fact-ledger`: sample の M-12 の追跡先は「未起票」で、recipe の仕上げチェックの言葉は「候補」である。
- `prj-fact-ledger`・`pm-orchestrator-playbook`・`sysd`: `dct` のテンプレートに、この 3 種の成果物の行が無い。足しても既存のカタログは壊れない。
- `mm`: 置き場（`reporting/meeting-minutes/`）が rulebook に無く、`dct` のテンプレートだけにある。`pr` の rulebook は置き場を書いている。

### 2.4. PJR-SQNJ の型ごとの判定の写し

「確定」は rulebook の `status`、「今」は `recipe` の今の宣言（`nn` は `not-needed`、`ud` は `undecided`、`省略` は項目なし）。

| 型                          | 確定  | 今   | 判定           | 理由                                                                                                                                                                     |
| --------------------------- | ----- | ---- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `nfr-availability`          | draft | ud   | 要る（共通）   | 稼働率の対象時間と除外、RTO の起点と終点、外部の SLA との整合で迷う。採点でも、通信回線の SLA の扱いがない、指標と測定方法で合格条件が食い違うと指摘された               |
| `nfr-integrity`             | draft | ud   | 要る（共通）   | 割合の分子・分母と整合性の境界の決め方で迷う。採点で、変更が 0 件の月の分母が未定義と指摘された                                                                          |
| `nfr-maintainability`       | draft | ud   | 要る（共通）   | 閾値に集計の方法（平均・最大・分位）と期間を付けるところが浅くなる。採点で、一次切り分け時間の起点（検知時刻）が未定義と指摘された                                       |
| `nfr-operations`            | draft | ud   | 要る（共通）   | 4 領域の網羅と、通知の段階・時間の決め方で迷う。採点で、再取得した日の数え方と、失敗が 0 件の月の分母が未定義と指摘された                                                |
| `nfr-performance`           | draft | ud   | 要る（共通）   | 負荷条件の根拠と、測定の環境・試行回数が浅くなる。採点で、30 回の全回・P95・平均のどれで判定するか、試験データの量が決まっていないと指摘された                           |
| `nfr-reliability`           | draft | ud   | 要る（共通）   | 記述ガイドが 9 種の中で最も短く、分子・分母と集計の期間は書き手まかせになる。採点で、異常終了が 0 回の月に MTBF を計算できないと指摘された                               |
| `nfr-security-safety`       | draft | ud   | 要る（共通）   | 主体ごとの権限の範囲、割合の母数、例外の運用で迷う。採点の指摘は 9 種で最多の 23 件で、判定条件のない要件、例外の期間を扱わない測定方法があった                          |
| `nfr-usability`             | draft | ud   | 要る（共通）   | 利用者の属性と、率の分母（操作・タスク・利用者）で迷う。採点で、被験者の属性ごとの人数と、全員か平均かが決まっていないと指摘された                                       |
| `nfr-index`                 | draft | ud   | 要らない       | 8 カテゴリは固定で、目的・代表指標・分冊の ID・導線を並べる索引である。判断は分冊側にある                                                                                |
| `sf-index`                  | draft | nn   | 要る           | 機能を切る粒度と、システムが担う処理と人に残す判断の分け方は、rulebook の列を満たすだけでは決まらない                                                                    |
| `sf`                        | ready | nn   | 要る           | 対象外、異常系の保持と回復、経路ごとの事後条件、受入観点の境界条件が浅くなりやすい。記述ガイドは判断基準と例を持つが、洗い出す順番は持たない                             |
| `uis`                       | draft | nn   | 要る           | 正常系だけを書き、空・処理中・結果不明などの状態と、失敗後の回復が抜けやすい。sample は 89 点・指摘 12 件                                                                |
| `clis`                      | draft | nn   | 要る           | 中断と再開、対象なし・スキップの終了、次の手が抜けやすい。構文の正本を写して終わる書き方になりやすい                                                                     |
| `bds`                       | ready | nn   | 要らない       | 章ごとの判断基準・推奨の列・例に加え、受入確認の手順（「運用ルール」）まで rulebook が持つ。帳票 1 つごとの作成で、数も少ない                                            |
| `dss`                       | draft | nn   | 要らない       | プロダクトに 1 つの文書で、章ごとに推奨の列・判断基準・例がある。値は正本（トークン定義・部品カタログ）から決まる                                                        |
| `opd-index`                 | draft | nn   | 要る           | 12 章が必須なのに、記述ガイドは章ごとに 1 行で、SLO・SLA・KPI の区別や責任分界の決め方は書き手まかせになる。本文に「recipe は不要」とあるため、要るとするなら本文も直す  |
| `opd`                       | draft | nn   | 要る（共通）   | 入口の文書の値を再掲してしまい、差分（補足・具体化・例外）になりにくい。記入の中身は `opd-index` の記述ガイドに従うため、recipe も共通にする                             |
| `opr-index`                 | draft | nn   | 要る（共通）   | 章の構成が `opr` と同じ 12 章で、手順の表の決め方も同じ。`opr` の recipe を共通に使う                                                                                    |
| `opr`                       | draft | 省略 | 要る           | 既に「必要だが未整備」の宣言である。判断の分岐、完了条件、証跡、再実行の重複防止が浅くなりやすい。運用の sample 11 件で、抜けと整合の指摘が 39 件と最多だった            |
| `otp-index`                 | draft | nn   | 要る（共通）   | 章の構成が `otp` と同じ 11 章。共通方針と分冊の書き分けを 1 つの recipe で示せる                                                                                         |
| `otp`                       | draft | 省略 | 要る           | 既に「必要だが未整備」の宣言である。採点で、当番の条件のあいまいさ、引き継いだ問合せの期限がないことを指摘された                                                         |
| `cop-index`                 | draft | nn   | 要る（共通）   | 章の構成が `cop` と同じ 10 章。採点で、障害時の判断に SLO の逸脱の基準がないと指摘された                                                                                 |
| `cop`                       | draft | 省略 | 要る           | 既に「必要だが未整備」の宣言である。採点で、判定点を判定する手順と証跡が手順の表にない、移行計画・入口の文書と条件が食い違うと指摘された                                 |
| `dmd-index`                 | draft | nn   | 要る（拡張）   | 冪等性・`run_id`・検証の合否は判断が要る。本文に `_UNDECIDED_` として「要否は未判断」とあり、宣言の `not-needed` と食い違う。今ある `dmd-recipe` に足すのが小さい        |
| `imp-business`              | draft | nn   | indie が決める | 影響度の尺度と集約の規則、判断根拠の書き方は判断が要る。一方で rulebook が観点ごとの良い例・悪い例を表で持ち、sample は 96 点・指摘 5 件で、浅さの事実は見つからなかった |
| `imp-data`                  | draft | nn   | indie が決める | 同上（sample は 90 点・8 件）。作るなら 4 種で 1 つ                                                                                                                      |
| `imp-interface`             | draft | nn   | indie が決める | 同上（sample は 90 点・9 件）。作るなら 4 種で 1 つ                                                                                                                      |
| `imp-operations`            | draft | nn   | indie が決める | 同上（sample は 94 点・5 件）。作るなら 4 種で 1 つ                                                                                                                      |
| `sysd`                      | draft | nn   | indie が決める | 個別の設計は書き手の差が大きいが、章の構成が任意で、recipe に求められる「章ごとの書き方」を固定しにくい。sample も `not-needed` である                                   |
| `ccd-mermaid`               | ready | nn   | indie が決める | 概念の選び方、関係の種別、多重度、図が扱う時点は判断が要る。同じ図の型（`cnd`・`cpd`・`cxd`）と `stsd` には recipe がある。浅さの事実は確かめていない                    |
| `dct`                       | draft | 省略 | indie が決める | 省略（必要だが未整備）の宣言だが、ドメインごとの template が `done_criteria` まで持ち、rulebook にも `done_criteria` の節がある。要らないなら `not-needed` に直す        |
| `bdd`                       | ready | nn   | 要らない       | 構造は schema で決まり、書くのは schema から読めない業務上の意味に限られる                                                                                               |
| `gl`                        | draft | nn   | 要らない       | 構造は schema で決まり、語ごとの定義を並べる                                                                                                                             |
| `cdsd`                      | draft | nn   | 要らない       | 標準の 6 列と列ごとの判断条件が rulebook にあり、中身は上流（データ辞書・プロセス仕様）から決まる。管理単位の分け方だけは判断が残る                                      |
| `cdt`                       | ready | nn   | 要らない       | 許容値の正本は schema・実装で、定義の方式ごとの必須の内容が rulebook で決まる                                                                                            |
| `sld`                       | ready | nn   | 要らない       | 標準の 6 列と 5 章で決まる。rulebook が「別のファイルにすると二重管理になる」と理由を書いている                                                                          |
| `bes-index`                 | draft | nn   | 要らない       | 行は上位の概念データフロー図（全体概要）の起点イベントから起こす。詳細化の判断の基準も rulebook にある                                                                   |
| `tsd-index`                 | ready | nn   | 要らない       | 区分・採用技術・担当責務の一覧で、採用した事実を並べる                                                                                                                   |
| `dct-index`                 | ready | nn   | 要らない       | ドメインの表示名・順序・グループの宣言で、template もある                                                                                                                |
| `ifx-api`                   | draft | nn   | 要らない       | 連携の目的・方向・失敗時の扱いは `ifx-index`（recipe あり）で決める。本体は OpenAPI の形式で、キーごとに定める内容が rulebook にある                                     |
| `ifx-msg`                   | draft | nn   | 要らない       | 同上。AsyncAPI と CloudEvents の形式で決まる                                                                                                                             |
| `ifx-file`                  | ready | nn   | 要らない       | 同上。構造の正本は外部の schema・型で、契約の必須の構造が rulebook にある。sample は 87 点・指摘 13 件でやや多い                                                         |
| `cdr`                       | draft | nn   | 要らない       | 規則は技術選定と linter の設定から決まり、template がある。規則の書き方（1 項目 1 規則、検証の表）も rulebook にある                                                     |
| `mm`                        | draft | nn   | 要らない       | 会議の記録で、5 つの章と表の列で決まる                                                                                                                                   |
| `pr`                        | draft | nn   | 要らない       | 期間の結果の要約で、正本は登録簿の個票にある                                                                                                                             |
| `pjr`                       | ready | nn   | 要らない       | 個票は `register add` が `item_type` ごとの template から作る                                                                                                            |
| `sch`                       | ready | nn   | 要らない       | 構造は schema、考え方は [[specdojo:schedule-design-guide\|Schedule設計ガイド]] にあり、track は生成する                                                                  |
| `pm-orchestrator-playbook`  | draft | nn   | 要らない       | 中身は実際に起きた事例と利用者の決定で、問いで引き出すものではない。template がある                                                                                      |
| `trc-requirements-to-specs` | draft | 省略 | 要らない       | `specdojo trace specs` が全章を生成し、手で書く章がない。省略（必要だが未整備）は `not-needed` に直すのがよい                                                            |
| `cdfd-mermaid`              | draft | nn   | 要らない       | 記法の型で、独立した成果物を作らない。内容の作り方は主の型（`cdfd-overview`）の recipe が持つ                                                                            |
| `cdfd-mermaid-sequence`     | draft | nn   | 要らない       | 同上（主の型は `cdfd`・`cdfd-uc`）                                                                                                                                       |
| `cdfd-d2`                   | draft | nn   | 要らない       | 同上（主の型は `cdfd-overview`）                                                                                                                                         |
| `cdfd-d2-sequence`          | draft | nn   | 要らない       | 同上（主の型は `cdfd`・`cdfd-uc`）                                                                                                                                       |
| `stsd-mermaid`              | draft | nn   | 要らない       | 同上。`stsd` の「状態遷移」の章の図の記法で、内容の作り方は `stsd-recipe` が持つ                                                                                         |

非機能要件で繰り返された指摘は次の 3 つで、どれも rulebook の記述ガイドが個々の分冊で部分的にしか触れていない。

- 割合や平均の分母が 0 になる期間の扱いがない（完全性・運用・信頼性の 3 分冊）。
- 複数回の測定を、全回・分位・平均のどれで判定するかがない（性能で 2 件、操作性で 1 件）。
- 時間の起点、数える対象の定義がない（保守性の検知時刻、運用の再取得した日）。

### 2.5. PJR-SQNJ の template を足さないほうがよい型の写し

| 区分                               | 型                                                                                     | 理由                                                                                                                                |
| ---------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| それ自身の成果物が無い（図の記法） | `cdfd-mermaid`、`cdfd-mermaid-sequence`、`cdfd-d2`、`cdfd-d2-sequence`、`stsd-mermaid` | 主の型の成果物の中のコードブロックに適用する。雛形は主の型の template が持つ                                                        |
| 全体を生成する                     | `trc-requirements-to-specs`                                                            | 手で書く章がない                                                                                                                    |
| 別の仕組みが雛形を持つ             | `pjr`、`dct`、`sch`                                                                    | `pjr` は `item_type` ごと、`dct` はドメインごとの template があり、宣言は 1 つしか書けない。`sch` の track は strategy から生成する |
| 対象ごとに章が変わる               | `sysd`、`opd`                                                                          | `sysd` は章の構成が任意。`opd` は差分のある章だけを置く                                                                             |
| 今ある template を宣言すれば足りる | `opr-index`                                                                            | `opr-template` が入口の文書と分冊の両方の骨組みを持つ。新しく作らず、宣言を足す                                                     |

`ccd-mermaid` は名前に記法が付くが、`ccd-<term>.md` という成果物を持つ主の型で、template を足せる。`sld`・`dss`・`opd-index` は本文に「template は不要」と理由つきで書いてあるため、足すときは本文の文も直す。

## 3. 完了条件

- PJR-57RT の F-1〜F-5 と、確定の後で直しても困らないものの 1 件目（`cdfd-uc` の sample の注記）を直してある。
- PJR-V3F0 の 1〜6 と、確定の後で直せる気づきのうち `sac` の 2 件・`prj-fact-ledger` の言葉・`mm` の置き場を直してある。成果物カタログの template に行を足すことはしない。
- PJR-SQNJ の対象の 54 種について、`recipe` の宣言を判定と決定に合わせてある（要る: 項目を省く、要らない: `not-needed`）。`undecided` は残っていない。`dmd-index` も項目を省く。本文に「recipe は不要」などと書いてある型は、本文も合わせてある。
- `template` の宣言は、`undecided` を残さず、足す型は項目を省き、足さないほうがよい型は `not-needed` にしてある。`not-needed` と理由つきで書いてある型は変えず、対応結果に一覧で挙げてある。`opr-index` は `opr-template` を宣言できるかを確かめ、できれば宣言してある。
- 図の記法の型の 3 つの欄は、読む実装と検査への影響を確かめてから、`not-needed` にそろえてある。困る影響があれば変えず、理由と案を対応結果に書いてある。
- 宣言を変えた型で、成果物カタログ・plan・採点の対象が、意図せず変わらないことを確かめてある。
- 確定済み（`ready`）の型は、宣言と、それに合わない本文の文だけを直す。
- 英語版をそろえ、翻訳元のハッシュを更新してある。
- 上のほかの言い回しや構成は変えない。文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案と、すでに型を使っている利用者への影響を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。型の採点も流さない。

- PJR-604Y の「選ぶことがあるもの」の 2 件目: `cbt-contracts` の rulebook の、検査の母集団の良い例の文書を wikilink の形にそろえる（確定済みでも、この 1 行は直す）。日本語版と英語版

- 先に作られた recipe（PJR-GVTC の非機能要件の分など）があれば、その宣言は残す。省くのは、まだ recipe が無い型だけである。非機能要件と契約テストの型は確定済み（`ready`）なので、宣言と、上に挙げた行だけを直す

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                       |
| --- | -------------------------------------- | ---- | ---- | -------------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | 由来の 3 件と PJR-604Y の指摘の箇所が、今の型に残っていることを確かめた    |
| 2   | 直してテストを足す                     | DEV  | done | 文書の宣言と本文だけの変更で、実装は変えていないため、テストは足していない |
| 3   | 対応結果にまとめる                     | DEV  | done | 「対応結果」に書いた                                                       |

## 5. 対応結果

PJR-57RT・PJR-V3F0・PJR-SQNJ・PJR-604Y の直しと indie の決定（R1〜R5）を、`cli` リポジトリの型の日本語版と英語版へ反映した。実装・`status`・`CHANGELOG.md` は変えていない。

### 5.1. 本文の直し

| 由来              | 直した内容                                                                                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| F-1               | `cdfd-d2` の図の例に、線の class（`flow_purchasing`・`flow_sales`）を足した                                                                                                                      |
| F-2               | `cdfd-d2-sequence` の委譲先のグループの表示ラベルを、例と sample に合わせて「グループ」を添える決まりにした                                                                                      |
| F-3               | `cdfd-mermaid` の凡例の注記の理由を直し、全体概要の凡例のサンプル図を例外として書いた                                                                                                            |
| F-4               | `cnd` の template で、不一致は修正し、未確認・未判定の経路だけを「メモ / 将来課題」へ書くことにした                                                                                              |
| F-5               | `cxd-mermaid` の人には `👤` を付け、外部システムには付けないと書いた                                                                                                                             |
| 57RT の気づき     | `cdfd-uc` の sample の図直後の注記に、使用線種を足した                                                                                                                                           |
| V3F0 の 1〜4      | 成果物カタログの template の `sf-index` の rulebook、進捗報告・議事録の ID の連番、個票の ID の説明を直した。`dct` の rulebook と `dct.schema.yaml` の例もそろえた                               |
| V3F0 の 5         | `pr` の sample の根拠 ID を schedule の形にし、同じ作業は同じ ID でそろえた                                                                                                                      |
| V3F0 の 6         | `trc-requirements-to-specs` に `recipe`・`template` の `not-needed` を足した                                                                                                                     |
| `sac`             | カタログの template の `note` に、`name` は H1 になるため`システム受入条件: <受入対象>` の形に替えることを足した。`done_criteria` は、システムとしての合格基準が根拠の要件と対応することに改めた |
| `prj-fact-ledger` | sample の M-12 の追跡先を「候補」にし、直前の説明の文も合わせた                                                                                                                                  |
| `mm`              | 置き場（`reporting/meeting-minutes/`）を「位置づけ」に足した                                                                                                                                     |
| 604Y の 2 件目    | `cbt-contracts` の検査の母集団の良い例を、wikilink の形にした                                                                                                                                    |

宣言の変更に合わせて、次の文も直した。

- `opd-index`・`opd`・`opr-index` の「recipe・template は不要」から recipe を外した。`dct`・`bes-index`・`cnd-mermaid`・`cpd-mermaid` の、宣言と合わない文を直した。
- 成果物作成ガイドの「template を持たない」rulebook の説明に、宣言が無い場合を足した（例に挙げている `tsd` の宣言が変わったため）。
- 成果物リファレンスの `型` 列を作り直し、`dct` の説明の文を合わせた。英語版の列は生成の対象外なので、手で直した。

### 5.2. 宣言の変更

| 項目       | 今の宣言            | 型                                                                                                                                                                                                            |
| ---------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `recipe`   | 項目を省いた        | `sf-index`、`sf`、`uis`、`clis`、`opd-index`、`opd`、`opr-index`、`opr`、`otp-index`、`otp`、`cop-index`、`cop`、`dmd-index`                                                                                  |
| `recipe`   | `not-needed` にした | `nfr-index`、`dct`、`trc-requirements-to-specs`、`cnd-mermaid`、`cpd-mermaid`、`cxd-mermaid`                                                                                                                  |
| `template` | 項目を省いた        | `sf-index`、`sf`、`uis`、`clis`、`bds`、`ccd-mermaid`、`bdd`、`gl`、`cdsd`、`cdt`、`bes-index`、`tsd-index`、`tsd`、`ifx-api`、`ifx-msg`、`ifx-file`、`imp-business`、`imp-data`、`imp-interface`、`mm`、`pr` |
| `template` | `not-needed` にした | `dct`、`trc-requirements-to-specs`、`cnd-mermaid`、`cpd-mermaid`、`cxd-mermaid`                                                                                                                               |
| `sample`   | 項目を省いた        | `sysd`                                                                                                                                                                                                        |
| `sample`   | `not-needed` にした | `cnd-mermaid`、`cpd-mermaid`、`cxd-mermaid`、`stsd-mermaid`                                                                                                                                                   |

- 上に無い対象の型は、もとの宣言が判定と決定に合っていたので変えていない。
- 非機能要件の 8 分冊（`nfr-index` を除く `nfr-*`）は、PJR-GVTC が先に `recipe: specdojo:nfr-recipe` を宣言したため、その宣言を残し、変えていない。
- rulebook の 3 欄に `undecided` は残っていない。

`template: not-needed` を変えなかった型は次のとおり（廃止済みの型を除く）。

| 区分                           | 型                                                                                            |
| ------------------------------ | --------------------------------------------------------------------------------------------- |
| 本文などに理由がある           | `sld`、`dss`、`opd-index`、`opd`、`opr-index`、`imp-operations`、`sysd`、`pjr`                |
| 足さないほうがよいと判定された | `sch`、`cdfd-d2`、`cdfd-d2-sequence`、`cdfd-mermaid`、`cdfd-mermaid-sequence`、`stsd-mermaid` |

`opr-index` に `opr-template` は宣言しなかった。`opr-template` は、分冊 `opr-<term>` に向けた文（`opr-index` のどの共通規約を参照し、何を具体化するかなど）で書かれ、章の名前も `opr-index` の 12 章と合わない。生成する文書の `rulebook` も `specdojo:opr-rulebook` である。

### 5.3. 読む実装への影響

- 図の記法の型: 困る影響は無いので、3 欄を `not-needed` にそろえた。plan は主の型の宣言だけを読むので変わらない。採点と確定で `cnd-mermaid` などを名指ししたとき、主の型の sample などを巻き込まなくなる。主の型の側では、これまでどおり対象になる。
- `not-needed` から省略に変えた型: 既存のカタログ・schedule・plan は書き換わらない。次の扱いは、「要るが、まだ無い」と宣言した結果として変わる。
  - 新しく schedule の strategy を作るとき、足りない型があるため `fully-guided` は選ばれず、`freeform` か `recipe-guided` になる。型を整備する段も省かれなくなる。
  - カタログに無い成果物の todo に `fully-guided` か `bootstrap-finalize` を指定すると、足りない型を示して起票を断る。
  - `sysd` は、sample を作るまで、型の見直しのレビューで sample が足りないと扱われる。
- 採点の対象: 該当する recipe・template・sample のファイルが無い型だけなので、増えない。

### 5.4. 確かめたこと

- `index stale-translations`: 翻訳 470 件がすべて最新である。
- `index kata-column --check`: `型` 列は最新である。
- `catalog validate --project prj-0001`: エラーは無い。未作成の文書と、宣言の無い会計の sample についての警告が出る。
- `grade list --target kata`: `cnd-mermaid`・`stsd-mermaid` は rulebook だけ、`cnd` は rulebook と sample が選ばれた。`sf-index`・`opr-index`・`sysd`・`dmd-index`・`tsd`・`nfr-index`・`dct` は、今あるファイルだけが選ばれた。
- 変えた文書の整形（prettier）を確かめた。全件のテストと lint は親の検証で確かめる。

### 5.5. CHANGELOG に書く事項

- 区分: Changed
  - 文案: 型の `recipe`・`sample`・`template` の宣言を見直しました。必要だがまだ無い型は項目を省き、不要な型は `not-needed` と宣言します。`undecided` の宣言は無くなりました。図の記法の型は、3 つとも `not-needed` です。
- 区分: Fixed
  - 文案: 成果物カタログの template で、システム化機能一覧に当てる rulebook と、進捗報告・議事録の ID の形（同日内の連番）を直しました。図の記法・進捗報告・議事録・システム受入条件・契約一覧などの型で、決まりと例の食い違いを直しました。
- すでに型を使っている利用者への影響
  - 作成済みの成果物・カタログ・schedule は、直さなくてよい。
  - 新しく schedule の strategy を作ると、recipe や template がまだ無い型で、進め方の選択と、型を整備する段が変わることがある。
  - カタログに無い成果物の todo に `fully-guided` を指定すると、足りない型があるときは起票できない。その場合は、ほかの進め方を選ぶか、自分のプロジェクトに型を用意する。
  - 前の版の template から作ったカタログは、`sf-index` の `rulebook` を `specdojo:sf-index-rulebook` に、進捗報告・議事録の `instance_id_pattern` を連番付きに直すとよい。

### 5.6. 残課題と引き継ぎ

- indie が選ぶこと: `opr-index` の template。案は、入口用の template を新しく作る、`opr-template` を入口と分冊の両方に使える形に直す、`not-needed` のままにする、の 3 つ。
- indie が選ぶこと: 影響調査の 4 種の template。`imp-operations` だけ本文に理由があるため `not-needed` のまま、ほかの 3 種は「要るが、まだ無い」になった。4 種をそろえるなら、どちらかに寄せる。
- 後続の作業: 項目を省いた型の recipe・template と、`sysd` の sample を、型の確定の後に作る。
- 後片付け: worktree の `tmp/bdkr/list.mjs`（使わなかった確認用のスクリプト）は、削除が許可されず残っている。commit の対象ではない。

## 6. 関連ドキュメント

- 由来: [[prj-0001:pjr-57rt-kata-confirm-review-diagram-notation]]、[[prj-0001:pjr-v3f0-kata-confirm-review-project-trace]]、[[prj-0001:pjr-sqnj-kata-recipe-necessity]]、[[prj-0001:pjr-604y-nfr-cbt-kata-recheck]]
- 先に同じ型を直した項目: [[prj-0001:pjr-b1wj-kata-pre-confirm-fixes-2]]、[[prj-0001:pjr-0rhh-kata-pre-confirm-fixes-3]]
- 宣言の意味の正本: [[specdojo:kata-guide]]
