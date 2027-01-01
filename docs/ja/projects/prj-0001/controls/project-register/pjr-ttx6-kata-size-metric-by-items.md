---
specdojo:
  id: prj-0001:pjr-ttx6-kata-size-metric-by-items
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: PM
  registered_at: "2027-01-01T10:12:23Z"
  completed_at: "2027-01-01T17:06:36Z"
  conclusion: 採点の大きさの上限を項目の数で補正し、業務の章を運用の章と数えないようにした。採点し直した 3 文書で、大きさの重い指摘は無くなった
  derived_from:
    - PJR-1HKX
---

# PJR-TTX6 大きさの指標が、項目の多い文書を必ず超過と判定する

## 1. 概要

採点の大きさの指標は宣言した sample との文字数の比で判定するため、要件・シナリオ・規則・遷移の多い文書は、重複を削っても重い指摘が残る。比べ方か基準の sample を直す

## 2. 入力

- 2026-12-31〜2027-01-01 の full の文書作り（PJR-1HKX）で、実行者と採点が書き残した気づきをまとめたもの。案は実行者の提案で、決まりではない
- `specdojo:bac-rulebook` の「本文要件」と `specdojo:bac-sample` には、実装との対応を書く章がない。本書のように実装との照合を載せると、sample を基準にした大きさの指標を超えやすい。直し方の案は、rulebook にこの章を置けるかを定め、置く場合は大きさの測り方か sample に反映すること。（実行 `T-FULL-DOCS-5B01`）
- `specdojo:bac-sample`（`bac-rulebook` の大きさの指標）。3 シナリオの sample を基準にした文字数比は、6 シナリオを持つ文書では超過しやすい。直し方の案: シナリオ数あたりの文字数で比べるか、大きい題材の sample を追加する。（実行 `T-FULL-DOCS-BJZ3`）
- `specdojo:bac-sample`、大きさの指標の基準。sample は 3 シナリオのため、6 シナリオと例外ケースを持つ BAC は必須の内容だけでも上限を超えやすい。直し方の案: 大きさの指標をシナリオ当たりで比べるか、複数シナリオの sample を追加する。（実行 `T-FULL-DOCS-EFH2`）
- 文書 `specdojo:bac-sample`、箇所は全体（分量の指標の基準）。sample は 3 シナリオで、8 シナリオの受入対象では必要なケースを書くと上限を超える。案: 分量の指標をシナリオ当たりで測るか、シナリオの多い sample を基準に加える。（実行 `T-FULL-DOCS-bac-routine-070`）
- specdojo:bac-sample（大きさの指標）。シナリオ 3 件の sample との文字数比で上限を判定するため、シナリオが多い BAC は重複がなくても超える。直し方の案: BAC はシナリオ 1 件あたりの文字数で比べるか、シナリオ数に応じて上限を補正する。（実行 `T-FULL-DOCS-bac-routine-075`）
- `specdojo:bes-sample` の大きさの指標。sample は人が操作するイベントだけの例で、時期で起きるイベント（interval / cron、取りこぼし、流し直し）は場面と条件が多く、上限に収まりにくい。直し方の案: `specdojo:bes-rulebook` に時期起点のイベントで書く範囲の目安を足すか、時期起点の sample を追加して大きさの基準を分ける。（実行 `T-FULL-DOCS-GAE8`）
- `specdojo:bps-rulebook` の「本文要件」と大きさの指標（sample 比）。入口ごとに経路が分かれる流れは、経路の表と受入観点で sample の 1.5 倍を超えやすい。経路差の書き方の指針（下位の BPS に分ける条件など）を rulebook か recipe に足す案。（実行 `T-FULL-DOCS-Y9QN`）
- fully-guided の磨き込みとして、grade result の指摘に対象を絞って既存の記述を直しました。F002・F004・F005 は修正しました。F001 は本書の対象外に書くだけでは `br-task-selection-strategy` の記述と食い違い、責務の所在を決める判断が要るため変更していません。F003 は判定例の削減か BR の分割という判断が要るため、言い直しの削減にとどめました。型の気づきは、`specdojo:br-rulebook` と `specdojo:br-sample` の分量の指標について executor の申し送りに記載があります。（実行 `T-FULL-DOCS-4KWF`）
- 文書 `specdojo:br-rulebook` / `specdojo:br-sample`、分量の指標。sample は判定規則が 3 件の単純な題材で、起点が複数あり例外が 10 件ある BR は、言い直しを除いても上限を超える。直し方の案: 規則・例外の多い題材の sample を足すか、規則数に応じた目安にする。分割する基準を rulebook に具体化する。（実行 `T-FULL-DOCS-4KWF`）
- `specdojo:br-sample`（大きさの指標の基準）。sample は規則 3 件・判定例 9 件の小さい題材で、違反の区分が多い判定ルールでは、違反ごとの判定例をそろえると大きさの上限とぶつかる。直し方の案: 区分の多い題材の sample を足すか、大きさの指標で判定例の表の扱いを見直す。（実行 `T-FULL-DOCS-6TQM`）
- `specdojo:br-sample`（大きさの基準）。複数の規則と分岐ごとの判定例を持つ BR は、単一の判定を扱う sample（1,786 字）の 2.5 倍に収まりにくく、判定例を削る必要が生じた。案: 規則数や判定例の表を考慮した上限にするか、複数の規則を持つ sample を大きさの基準に加える。（実行 `T-FULL-DOCS-BP5B`）
- `br-sample` (文書 ID `specdojo:br-sample`) は入力が 4 つの単一判定である。委譲先の振り分けのように分岐の多い BR は、判定例をそろえると大きさの指標 (sample 比) の上限を超えやすい。案は、分岐の多い題材の sample を足すか、大きさの指標で判定例の表の扱いを見直すこと。（実行 `T-FULL-DOCS-W053`）
- specdojo:br-sample（大きさの指標の基準）。判定の分岐が多い実装復元の題材では、必須の判定例・入力・未決事項を満たすだけで sample の 2.5 倍近くになる。案は、分岐の多い判断を扱う大きめの sample を追加するか、大きさの指標から判定例の表を除くこと。（実行 `T-FULL-DOCS-Z45Y`）
- `specdojo:cbt-contracts-rulebook` の「契約一覧」の記述ガイドと sample。契約の数が多いプロダクトでは 1 契約 1 行の決まりだけで sample の 2.5 倍に達する。直し方の案: 契約一覧を分野ごとの文書に分ける条件を足す。（実行 `T-FULL-DOCS-7XZS`）
- `specdojo:ccd-sample`（分量の指標の基準）。sample は関連が3件で、本書は20件超ある。rulebook は全関連を表で網羅することを求めるため、sample との文字数比では大きな図が必ず超過する。直し方の案は、関連の件数やエンティティ数で分量の基準を補正すること。（実行 `T-FULL-DOCS-YCE7`）
- `specdojo:imp-business-sample`、箇所「影響詳細一覧」。sample は 4 業務が題材のため、8 業務を扱うと行数だけで大きさの指標が上がりやすい。直し方の案: 対象業務が多いときの判断根拠と備考の縮め方を、rulebook の「影響詳細一覧」の記述ガイドに示す。（実行 `T-FULL-DOCS-imp-business-070`）
- `specdojo:nfr-security-safety-sample` は約 5,000 字で、脅威と主体が少ない小さな業務システムを題材にする。要件が 18 件で脅威 ID と受け持ちの分担を持つ題材では、必須の表だけで大きさの指標の minor の上限（1.5 倍）を超えやすい。直し方の案: 要件の件数に応じて上限を読み替えるか、要件の多い題材での測定方法の表のまとめ方（共通の判定時期と検証先を表の外に書いてよいか）を `specdojo:nfr-security-safety-rulebook` の「測定・検証方法」に書く。（実行 `T-FULL-DOCS-7QNW`）
- `specdojo:opr-rulebook`、箇所は frontmatter の `sample`。大きさの指標と plan の参照 sample が、一覧の先頭の `specdojo:opr-access-control-sample` になり、障害対応の題材には `specdojo:opr-incident-sample` があるのに使われない。直し方の案: 成果物の `&lt;term&gt;` に対応する sample を選ぶ、または成果物側で sample を指定できるようにする。（実行 `T-FULL-DOCS-PVC1`）
- `specdojo:sac-rulebook`「記述ガイド」の受入条件は「代表パターンを 2〜8 件程度」とし、大きさの指標は 4 件の `specdojo:sac-sample` を基準にする。要件と受入条件を 1 対 1 で対応させる本書（18 件）では、指摘が解けない。案: 要件と 1 対 1 で対応させる場合は件数の目安の対象外とするか、条件の表にまとめる形式を rulebook に足し、大きさの指標は条件 1 件あたりで比べる。（実行 `T-FULL-DOCS-3PGJ`）
- 章構成は既存の本文を基準にし、sample は形式の参照だけに使った。`cbt-contracts` が実在することを確かめ、「未作成」の記述と暫定の観測先を外してリンクに替えた（F015・F016・F018 に対応）。事実の確認のため、plan で宣言されていない `cbt-contracts`・`cbt-policy`・`sf-execution-guard`・`sysd-execution-security` を読み取りだけで参照した。これは plan の参照範囲の定めを超える参照である。F004・F006 は、要件 `nfr-sec-017` と仕様 `sf-execution-guard` で `G-01`・`G-09` の記録の扱いが合わず、例外の範囲の判断になるため直していない。F010 は、要件 18 件に 1 対 1 で対応する受入条件と章構成を保つため、言い直しと経緯の削減にとどめた。型の気づきは、executor の申し送りに記載がある（`specdojo:sac-rulebook` の件数の目安と大きさの指標）。（実行 `T-FULL-DOCS-3PGJ`）
- specdojo:sac-sample (大きさの指標の基準)。sample は受入条件が 4 件で、条件が 8 件ある本書は、必須の小見出し構成だけで 1.5 倍を超えやすい。直し方の案: 大きさの指標を受入条件 1 件あたりで比べるか、件数に応じて上限を補正することを採点側の決まりに加える。（実行 `T-FULL-DOCS-GTX5`）
- `specdojo:sac-sample` は受入条件が 4 件のため、条件が多い成果物は必須の要素を保つだけで大きさの指標の上限を超えやすい。案: 大きさの指標を受入条件 1 件あたりで比べるか、sac の上限を調整する。（実行 `T-FULL-DOCS-XJ04`）
- `specdojo:stsd-sample` と大きさの指標。sample は遷移が 10 で、遷移が 43 の本書は図と表の必須行だけで上限に近づき、条件や補足を削ることになった。直し方の案は、遷移数に応じて上限を調整するか、図の矢印と遷移表の行を大きさの計数から一部除くこと。（実行 `T-FULL-DOCS-BRJ6`）
- `specdojo:sysd-rulebook` と `specdojo:sysd-head-office-product-lookup-sample`。大きさの指標の基準が、1 つの照会機能を扱う小さな sample だけのため、14 の守りと 18 の要件の対応を正本として持つ横断の設計では、重複を削っても上限を超える。直し方の案: rulebook に、対応表や一覧の正本を持つ設計の分冊の目安を足すか、規模の近い sample を足す。（実行 `T-FULL-DOCS-2Z6K`）
- `specdojo:sysd-rulebook`。推奨の sample `specdojo:sysd-head-office-product-lookup-sample` は、1 つの操作の設計で約 5 千字であり、複数の守りと要件・テスト・コードの対応表を正本として持つ横断的な設計では、大きさの指標が常に major になる。直し方の案: 対応表や固定の一覧を正本として持つ設計の扱い（分冊の条件、または実装の定義を正本とする参照の書き方）を、rulebook の「本文要件」か「記述ガイド」に足す。（実行 `T-FULL-DOCS-C922`）
- `specdojo:sysd-critical-flows-template` の「正本と変更影響」「未決事項と後続作業」は rulebook が必須とする節だが、大きさの指標（`cli:src/grade/size-metrics.ts` の `DOCUMENT_OPERATIONS_RE`）は文書の運用の章として数える。「PRによる留保事項承認とmain昇格」のように、フロー名に「承認」を含む本体の節も数える。直し方の案: この型の必須の節とフロー詳細の配下を集計から外す。（実行 `T-FULL-DOCS-9SDQ`）
- `specdojo:sysd-head-office-product-lookup-sample` は 1 つの照会機能の設計で、権限・移行・実機確認まで持つ provider 別の子設計とは範囲が違う。大きさの指標の基準にすると、判断に要る内容だけでも上限を超えやすい。直し方の案: `sysd-rulebook` の `sample` に provider 別の子設計の sample を足すか、大きさの基準にする sample を成果物ごとに選べるようにする。（実行 `T-FULL-DOCS-4VG8`）
- `specdojo:sysd-head-office-product-lookup-sample` の全体。業務システムの題材で分量が小さく、agent 設定の設計では大きさの比較基準に合いにくいです。案は、実行基盤・設定の設計向けの sample を分けることです。（実行 `T-FULL-DOCS-DVKX`）
- ID `specdojo:trc-requirements-to-specs-sample`。要求 4 件の例なので、大きさの指標の基準にすると、要求が多い実際の文書は上限を超えやすい。案: 生成のビューは文字数の比較から外すか、表の行を除いて比べる。（実行 `T-FULL-DOCS-SME4`）
- `cbt-contracts` の sample は題材が小さく、正本が多い製品では大きさの目安の 1.5 倍と行の網羅を両立できない。案: 一覧の文書は行の数で目安を変えるか、分割の基準を rulebook に足す。（実行 `T-FULL-DOCS-HDDN`）
- br-sample は入力 4 項目の小さな例で、分岐の多い判定の BR では大きさの指標が超過しやすい。規模の大きい例を sample に足すか、指標の扱いを見直す。（実行 `T-FULL-DOCS-ZQF2`）

## 3. 完了条件

- 項目（シナリオ・受入条件・規則・遷移・関連・フロー・対応表の行など）の数が sample より多い文書は、項目の数に合わせて補正した上限で判定する。補正の仕方は、案を 2 つ以上、specdojo-cli の `docs/ja/product/` と prj-0001 の実在の文書に当てて比べ、数字の表とともに選んだ理由を対応結果に書いてある。
- 項目の数は決まった規則で数え、どの文書でも同じ結果になる。項目を水増しするだけで上限がいくらでも上がることがないよう、歯止めがある。
- 項目の数が sample 以下の文書の上限は、今までと変わらない。
- 本当に冗長な文書（項目の数に対して長いもの）は、今までどおり指摘になる例をテストで確かめている。
- 本文の業務の章が、見出しの語だけで文書の運用の章に数えられる誤りを直している。
- 採点の指標の出力に、補正に使った項目の数と上限が出て、採点する人が理由を追える。
- `br-actor-assignment`・`trc-requirements-to-specs`・`sysd-execution-security` の新しい指標の値を、前の値と並べて対応結果に書いてある。採点し直しは、この項目の後にオーケストレーターが行う。
- 型は、この直しに要るところだけを変える。変えたときは、対応する sample・template・recipe と英訳をそろえる。sample を選び分ける件（opr など）と、型ごとの分冊の目安は、ここでは扱わず残課題に書く。
- 利用者への影響を `CHANGELOG.md` の `[Unreleased]` に書いてある。全体のテストと検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ                                                                |
| --- | -------------------------------- | ---- | ---- | ------------------------------------------------------------------- |
| 1   | 補正の案を実在の文書で比べて選ぶ | DEV  | done | 5 案を 174 文書に当て、増えた項目の分だけ基準を上げる案 E を選んだ  |
| 2   | 道具と、要るなら型を直す         | DEV  | done | `cli:src/grade/` を直した。型は変えていない（道具だけで直せたため） |
| 3   | 問題の 3 文書の指標を確かめる    | DEV  | done | 前後の値は「問題の 3 文書の値」の表。採点し直しはオーケストレーター |

## 5. 対応結果

### 5.1. 項目の数え方と補正の仕方

- 項目は、表のデータ行、ID を持つ見出しの節（`BAC-01`・`SAC-SEC-01` など）、Mermaid と D2 の関係線の行の 3 種類とし、全部の型で同じ規則で数える。中身が 2 欄に満たない行、同じ行の繰り返し、本文のない節は数えない。
- 項目の合計が sample より多い文書だけ、種類ごとに「増えた件数 × sample の 1 件の平均の文字数」を sample の文字数に足し、補正した基準にする。上限の倍率（minor 1.5・major 2.5）は変えない。
- 歯止めは 3 つ。足すのは実際に増えた文字数まで、1 件に認めるのは sample の平均まで、基準は sample の 8 倍まで。短い行を足しても言い直しの分の余裕はほとんど増えず、1 件を長く書いても上限は上がらない。

### 5.2. 案の比較

`cli:docs/ja/product/`（`trash/` を除く）と prj-0001 の文書のうち、sample を引ける 174 件に当てた。件数は sample との比の指標だけのもので、sample より 1,000 字以上大きい文書を数えた。

| 案                                                     | major | minor | 判断                                                                                             |
| ------------------------------------------------------ | ----- | ----- | ------------------------------------------------------------------------------------------------ |
| 今まで（補正なし）                                     | 10    | 71    | -                                                                                                |
| A: 項目の数の比を上限に掛ける（8 倍まで）              | 1     | 15    | 短い行を足すだけで、項目でない本文の上限まで上がる。`cbt-smoke` は 2.54 が 0.39 になり、緩すぎる |
| B: 表の行を文字数から除いて比べる                      | 20    | 53    | sample の行も除くため比が上がる文書が多い。`sysd-codex-agent-settings` は 2.15 が 4.49 になる    |
| C: 増えた項目の文字数を、本文から引く                  | 3     | 42    | 水増しには最も強いが、項目に伴う説明を認めず、`br-actor-assignment` は 3.63 で major のまま残る  |
| D: 増えた項目の文字数を、sample の側に足す（3 倍まで） | 1     | 34    | `trc-requirements-to-specs` は 202 行が sample の 22 行の 9 倍あり、2.36 で minor のまま残る     |
| E: D と同じで、8 倍まで（採用）                        | 1     | 33    | 項目の多い文書の超過が解け、項目が増えていない長い文書の指摘は残る                               |

- E で major のまま残る `sysd-job-execution`（3.54）は、項目の数が sample 以下（36 件と 39 件）で本文が長い。agent 設定の設計 6 件も、項目が増えていないか、わずかに多いだけなので minor が残る。
- 3 倍を超えて補正されるのは `trc-requirements-to-specs`（6.97 倍）だけで、8 倍に広げてもほかの文書の判定は変わらない。

### 5.3. 問題の 3 文書の値

今までの値は、今の本文を直す前の道具の規則で測ったもの。上限は「minor / major」の文字数。

| 文書                        | 文字数 | 項目（本文 / sample） | 今までの比 | 新しい比 | 今までの上限   | 新しい上限      | 新しい判定     |
| --------------------------- | ------ | --------------------- | ---------- | -------- | -------------- | --------------- | -------------- |
| `br-actor-assignment`       | 8,627  | 76 / 23               | 4.83 major | 2.19     | 2,679 / 4,465  | 5,904 / 9,840   | minor          |
| `trc-requirements-to-specs` | 12,860 | 202 / 22              | 7.07 major | 1.01     | 2,730 / 4,550  | 19,031 / 31,718 | 上限を超えない |
| `sysd-execution-security`   | 28,965 | 105 / 39              | 5.44 major | 2.19     | 7,985 / 13,308 | 19,872 / 33,120 | minor          |

2 件に minor が残るのは、1 件あたりの文字数と項目でない本文が sample より長いためである。採点者が削れる箇所を示さなければ、今までどおり note に下がり減点しない。

### 5.4. 文書の運用の章の数え方

- 対象を書かない見出し（「見直し条件」「承認」）と文書を名指しする見出しだけを数える規則を、`guide`・`reference`・`standard` から全部の型へ広げた。ID を持つ項目の節とその配下も数えない。
- `sysd-critical-flows` の運用の章の割合は 30% から 0%、`sysd-execution-security` は 21% から 0% になった。sld の見直し前に重かった「確認事項と変更影響」「検証手順と受入条件」は、今までどおり数えることをテストで確かめた。

### 5.5. 成果物

- `cli:src/grade/size-items.ts`（新規）・`size-metrics.ts`・`plan.ts`・`messages/`、`cli:src/shared/grade-result.ts`: 項目の数え方、補正、運用の章の数え方、grade plan と指摘の文。
- `cli:docs/specdojo/schemas/v1/` の `grade-result.schema.yaml`・`pm-review-viewpoints.schema.yaml`: `size_metrics` の項目の追加と説明。
- `cli:docs/ja/specdojo/references/command-reference-grade.md` と英訳、`cli:CHANGELOG.md` の `[Unreleased]`。
- `cli:tests/src/grade/size-items.test.ts`（新規）・`size-metrics.test.ts`: 項目が多いだけの文書は超過せず、項目に対して長い文書と 1 件が長い文書は major のままであること、項目が sample 以下なら上限が変わらないことを確かめる。

### 5.6. 残課題

- 3 文書の採点し直し（オーケストレーター）。
- sample を題材で選び分ける件（`opr` の障害対応、`sysd` の agent 設定・provider 別の子設計、時期で起きる `bes`）。項目の数が sample と変わらないため、この補正では解けない。
- 型ごとの分冊の目安（`br`・`sysd`・`bps`・`cbt-contracts` など）。
- `specdojo:bac-rulebook` に実装との対応を書く章を置けるかと、`specdojo:sac-rulebook` の受入条件の件数の目安（2〜8 件）を要件と 1 対 1 の文書にどう当てるか。

### 5.9. 確かめと取り込み（specdojo-orchestrator、2027-01-02）

- 歯止めを 5 か所で 1 つずつ外すと、対応するテストが落ちた。全テスト 12,634 件・型・lint の合格を確かめ、cli の `develop`（`024fad9d`）へ取り込んだ（GitHub へは未送信）。
- 3 文書を採点し直した（run `ttx6-size-0102`）。大きさの指標による major は 3 文書とも無い。`sysd-execution-security` は 94 点で合格、`br-actor-assignment` は 93 点で合格。どちらも大きさは minor に収まった。
- `trc-requirements-to-specs` は 91 点で要修正のまま。残る major 3 件は内容の指摘で、大きさではない。

## 6. 関連ドキュメント

- [[specdojo:command-reference-grade|CLIコマンドリファレンス（grade）]]
- [[br-actor-assignment]]、[[trc-requirements-to-specs]]、[[sysd-execution-security]]
- [[prj-0001:pjr-2q0g-grade-conciseness-metrics]]
