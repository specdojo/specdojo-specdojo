---
specdojo:
  id: prj-0001:pjr-r2se-kinuya-accounting-run1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: review
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-12-20T06:06:11Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-FFTX
  depends_on:
    - PJR-PN15
---

# PJR-R2SE きぬやの会計システムの通しの文書を型だけで作る（1 周目）

## 1. 概要

通しの sample（PJR-FFTX）の本番の 1 周目。きぬやの会計システムを作るシナリオで、型だけを手がかりに prj から BAC までを作り、途中の変更を入れ、samples/ に kinuya-accounting- を付けて置き、型の不足を記録する

## 2. 入力

- PJR-PN15 の決定（2026-12-20、indie）に従う。題材は駄菓子屋きぬやの会計システム、範囲は日次の仕訳から月次の締め・年度の決算書まで、途中の変更は税理士への月次データの出力。
- 今晩の夜間に流す。型の直しは後の todo で行い、この todo では型を変えない。

## 3. 完了条件

- 一時的なフォルダ（`tmp/scenario/kinuya-accounting/` など、git 管理の外）で `specdojo init` した作業場所を作り、PJR-PN15 の決定のとおり、駄菓子屋きぬやの会計システムを作るシナリオのメモ（目的・関係者・制約・範囲・販売管理との境目・途中で入れる変更）を書く。範囲は日次の仕訳から月次の締め、年度の決算書まで。税・会計の制度に関わる点は `_ASSUMPTION_` で前提として示し、税率や制度の細かい規定を事実として書かない。
- 型（cli の `docs/ja/specdojo/` の rulebook・recipe・template）だけを手がかりに、prj（概要・範囲・成功と受け入れの基準）→ CDFD → BR → BPS → BES → BAC の順に、各段でシナリオのメモと前の段の文書を入力にして作る。今の sample（きぬやの販売管理など）を手本として読まない。型で足りず迷った点、型が求める入力が無かった点は、補わずに記録する。
- 初回の一式の後に、途中の変更（月次で税理士に渡すデータの出力を足す）を入れ、直すべき文書を型から特定して直す。変更の前と後、直した文書と理由を記録する。
- できた文書を cli の `samples/` の直下へ `kinuya-accounting-<型の名前>-sample.md` として置き、frontmatter の `specdojo.id` を `specdojo:kinuya-accounting-<型の名前>-sample`、`specdojo.type` を各型の成果物の type、`specdojo.status` を draft、`specdojo.rulebook` を各型の rulebook にする。文書どうしの参照は置き換えた ID の wikilink にする。今の sample と rulebook の `sample` の欄は変えない。
- 型をまたぐつながり（ID の一意性と参照先、用語の意味、目的から業務・出来事・受入までの追跡、変更の波及の漏れ）を確かめた結果と、型で迷った点・型の不足の一覧（型ごと）を、個票の対応結果に書く。型そのものは直さない（直しは後の todo で行う）。
- 検査: cli で `npm run lint:md`、`npm run lint:fm`、`npm run validate:schema`、`npm run check:kata-column` を通す（索引の作り直しは `specdojo build --only index`）。統合の後にオーケストレーターが一式を grade する。
- CHANGELOG は変えない。対応結果の「CHANGELOG に書く事項」の小節に区分と行の文案を書く。

- 作業場所の specdojo は、npm の 0.19.0 ではなく手元の cli の develop を使う（`npm install /workspaces/specdojo-workspace/specdojo-cli` か `npm link specdojo`）。今日の型の直し（dmd・sac・mtp の recipe と template、ready にした型など）を含めて試すため（indie と決めた、2026-12-20）。使った specdojo の版と cli の develop の commit を対応結果に書く。

- 使う specdojo の版の変更（indie の判断、2026-12-20）: 0.19.1 を公開したため、作業場所の specdojo は手元の cli の develop ではなく npm の `specdojo@0.19.1` を使う（`npm install --save-dev specdojo@0.19.1`）。今日の型の直しは 0.19.1 に入っている。使った版を対応結果に書く。この行は、上の「手元の cli の develop を使う」の行より優先する。

## 4. 作業内容

| No  | 作業                           | 担当               | 状態 | メモ                                                                       |
| --- | ------------------------------ | ------------------ | ---- | -------------------------------------------------------------------------- |
| 1   | 独立環境の初期化とシナリオ固定 | BA                 | done | npm 配布版 0.19.1 を使用。作業場所・再取得制約は対応結果に記録             |
| 2   | 型だけから初回一式を作成       | BA                 | done | prj 3、CDFD 2、BR 3、BPS 3、BES 3、BAC 1 の計 15 文書                      |
| 3   | 月次出力の変更と保存           | BA                 | done | CH-01 を投入し、最終 18 文書を cli の samples/ 直下へ保存                  |
| 4   | 横断確認と型・入力の不足記録   | BA                 | done | ID・参照・用語・追跡・変更波及を確認。未決事項を隠さず記録                 |
| 5   | 整形・静的検査                 | BA                 | done | executor の検査結果を下記に記録。親検証は runner が実行                    |
| 6   | 統合後の一式 grade             | オーケストレーター | open | 実 agent CLI と使用枠を要する統合後の作業。executor からは起動せず申し送る |

## 5. 対応結果

### 実行条件とシナリオメモ

- 完了条件は本個票の第 3 節を採用した。これは型だけで文書を作る第 1 周であり、会計システムの実装・業務受入の完了ではない。
- 使用版は npm 配布の `specdojo@0.19.1`。親の `package-lock.json` の取得元は npm レジストリの `specdojo-0.19.1.tgz` で、導入済み package の版も 0.19.1 と確認した。ローカル develop 版への差替えはしていない。参考として成果物の保存先 cli の開始 commit は `83a79ef0f4d2dc0f9726753844f98e43a6ffb869`。
- 作業場所は git 管理外の `tmp/scenario/kinuya-accounting/`。新規 npm install はオフラインキャッシュ不足（ENOTCACHED）、通常接続も名前解決失敗（EAI_AGAIN）となったため、導入済みの npm 0.19.1 の CLI を相対パスで直接起動した。新規インストールが成功したとの主張はしない。
- `specdojo init --yes --project prj-9001 --name 'きぬや会計シナリオ' --no-register --no-slidev --provider codex --nickname scenario` を実行した。親の設定を拾わないよう一時環境内に空の `.specdojo/specdojo.config.json` を先置きした。初回に親へ生成された名簿と npm script の変更は自身の追加分だけを除去し、リポジトリに新規 project は残していない。初期化・二段階生成に用いた一時ファイルは確認後に除去した。
- 作成に使用した資料は cli の prj 3 型、CDFD 概要・詳細、BR・BPS・BES・BAC の rulebook・recipe・template、および CDFD の Mermaid 記法ルール。既存 sample の本文は作成の手本として読んでいない。既存文書との ID 衝突検査では frontmatter の ID のみ機械的に取得した。使用した 9 種・27 ファイルの型は導入済み npm 0.19.1 とバイト単位で一致することも確認した。

固定した入力は次のとおり。

| 項目             | シナリオの内容                                                                                                                     |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 目的             | 日次の売上・仕入・つけの入金から仕訳を起こし、月次の試算表と締め、年度の決算書まで根拠をたどれるようにする                         |
| 関係者           | 店主、会計担当、販売管理の担当。変更後は税理士が出力先に加わる。具体的な人・役割割当・承認権限は入力にない                         |
| 制約             | 小規模店舗の会計業務。消費税の詳細計算と申告は対象外。実績、予算、期限、科目対応、年度区切り、期首残高、決算整理、訂正方針は未提供 |
| 販売管理との境目 | 販売管理から日次の締めの結果を受け取る。販売・在庫・つけ残高の更新は販売管理が担う                                                 |
| 税・会計の前提   | _ASSUMPTION_: 仕訳・試算表・決算書を扱う会計方式を想定する。適用制度、税率、法定の帳票形式を事実として定義していない               |
| 途中の変更       | 初回 15 文書の保存後、税理士へ渡す月次データの出力を追加する。出力項目・形式・渡し方・権限・再出力は未提供                         |

### 成果物と読む順番

すべて `cli:docs/ja/specdojo/samples/` の直下。ファイル名は `kinuya-accounting-<型名または型名と対象>-sample.md`、ID は `specdojo:` とファイル名の拡張子以外を結合したもの。複数の BR・BPS・BES は型の一文書一責務の規則に従って対象を付けた。全 18 文書が draft で、各型の成果物 type と rulebook を宣言する。

1. [[specdojo:kinuya-accounting-prj-overview-sample|概要と一式の目次]] → [[specdojo:kinuya-accounting-prj-scope-sample|範囲]] → [[specdojo:kinuya-accounting-prj-success-criteria-and-acceptance-criteria-sample|成功基準と受入条件]]。
2. [[specdojo:kinuya-accounting-cdfd-overview-sample|CDFD 全体概要]] → [[specdojo:kinuya-accounting-cdfd-sample|CDFD 会計グループ]]。一つのグループ内に日次・月次・年度・出力の領域を置き、グループ横断 CDFD は非該当とした。
3. 下表の BR → BPS → BES → [[specdojo:kinuya-accounting-bac-sample|BAC]]。初回作成時に後続の BES を必要とした箇所は ID を予約し、一式保存時に参照を照合した。

| 対象     | BR                                                     | BPS                                                     | BES                                                                      |
| -------- | ------------------------------------------------------ | ------------------------------------------------------- | ------------------------------------------------------------------------ |
| 日次     | [[specdojo:kinuya-accounting-br-daily-sample\|判定]]   | [[specdojo:kinuya-accounting-bps-daily-sample\|仕訳]]   | [[specdojo:kinuya-accounting-bes-daily-sample\|日次仕訳が確定した]]      |
| 月次     | [[specdojo:kinuya-accounting-br-monthly-sample\|判定]] | [[specdojo:kinuya-accounting-bps-monthly-sample\|締め]] | [[specdojo:kinuya-accounting-bes-monthly-sample\|月次締めが確定した]]    |
| 年度     | [[specdojo:kinuya-accounting-br-annual-sample\|判定]]  | [[specdojo:kinuya-accounting-bps-annual-sample\|決算]]  | [[specdojo:kinuya-accounting-bes-annual-sample\|年度決算書が確定した]]   |
| 月次出力 | [[specdojo:kinuya-accounting-br-export-sample\|判定]]  | [[specdojo:kinuya-accounting-bps-export-sample\|出力]]  | [[specdojo:kinuya-accounting-bes-export-sample\|月次データが出力された]] |

### 変更 CH-01 の前後と波及

初回は `before-change/` に 15 文書を保存してから、月次出力の変更を投入した。変更後との差分を比較して最終 18 文書を保存した。再確認できる差分の要点を次表に残す。制度上の判断を新たに追加したものではない。

| 対象               | 変更前                         | 変更後・理由                                                                             |
| ------------------ | ------------------------------ | ---------------------------------------------------------------------------------------- |
| 概要               | 日次・月次・年度の説明可能性   | 月次出力を実現したいことに追加。最後に一式への目次を付与                                 |
| 範囲               | 税理士への出力は初回の対象外   | 出力を対象システムに追加し、税理士側の取込・申告との境界を明記                           |
| 成功基準・受入条件 | BV-01〜03、AC-01〜03           | BV-04 と AC-04 を追加し、SC-02 の月次説明に出力根拠を追加。旧証跡で新条件を代替しない    |
| CDFD 概要          | P-01〜03、会計方針と会計記録   | P-04、月次出力契約、月次出力記録、税理士を追加。出力の起点と正本が独立するため           |
| CDFD 詳細          | 日次・月次・年度のプロセスと図 | P-04-01 と出力図・入出力・例外 E-04-01・状態参照を追加                                   |
| BR                 | 日次・月次・年度の判断         | `br-export` を追加。受領契約は未提供として記録し、既存の会計判断は変更しない             |
| BPS                | 日次・月次・年度の三つの成果   | `bps-export` を独立追加し、月次 BPS に出口の参照を追加。締めの成功と出力の成功を区別する |
| BES                | 三つの確定事実                 | `bes-export` を追加。出力要求・出力成立・税理士側の取込は別の事実として区別する          |
| BAC                | BAC-01〜03                     | BAC-04 と出力契約の未決事項を追加。受入結果が未知である点も明記                          |

日次・年度の BR/BPS/BES と月次の BR/BES は意味を変える必要がないと判断した。変更による新規は 3 文書、内容更新は 7 文書、残り 8 文書は書式整形以外の内容を維持した。

### 型ごとの迷い・不足と入力不足

「入力不足」は型の欠陥とは区別する。以下は後続の型改善・入力確認の候補であり、本タスクでは型を変更していない。判断が未決の業務経路を、正常な会計処理や合格例で埋めてはいない。

| ID   | 型                      | 区分・観測した箇所                                                                                                                                 | 影響・当面の扱い・次のアクション                                                                                                                                                                       |
| ---- | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| G-01 | prj 概要                | 入力不足。recipe の現状・頻度・価値仮説の測定に対し、実績と現行負荷がない                                                                          | 数値を創作せず未測定と記載。店主・会計担当が試行前に現行を測る                                                                                                                                         |
| G-02 | prj 範囲                | 入力不足。対象期間・承認経路・費用と期限のトレードオフがない                                                                                       | 日付・承認を断定せず、店主が試行計画時に決める                                                                                                                                                         |
| G-03 | prj 成功基準と受入条件  | 入力不足。SC の目標値と確認役割、AC-04 の受領契約がない                                                                                            | SC の測定方法・時期は残し閾値を未決にする。店主・税理士が出力試行前に受領条件を合意する                                                                                                                |
| G-04 | CDFD 概要               | 型の入口の改善候補。指定の「CDFD」だけでは概要・グループ別・ユースケース別の選択が自明でなく、詳細 template は概要を必須の入力にする               | 概要型も読み、一グループを選んだ。後続で通し作成時の型選択の案内を検討する。既存台帳・役割の未提供は別の入力不足                                                                                       |
| G-05 | CDFD 詳細               | 入力不足と進め方の改善候補。状態の正本 STSD を求めるが prj→BAC の指定列に STSD がない。例外時処置の聞き取り結果もない                              | `stsd-accounting` を未存在 ID として仮置き。状態や例外の再開規則を創作しない。店主・会計担当が初回試行前に確認し、後続で補助成果物の扱いを検討する                                                     |
| G-06 | BR                      | 入力不足。recipe は実際の判断例を起点とするが、科目対応・締め・決算整理・重複や欠損の扱いがない                                                    | R-01・R-02 に不足を明示し、数値の期待値を確定しない。店主・会計担当が根拠と代表例を受領後、規則・例外・判定例を更新する                                                                                |
| G-07 | BPS・BES                | 入力不足と順序の改善候補。BPS は BES・BDD・STSD、BES はイベント一覧・データモデルとの照合を求めるが指定列では未作成                                | 作成する BES は予約した ID を最終一式で解決。未作成の `bes-index-accounting`・`bdd-accounting`・`dm-accounting` は未照合のまま残す。会計担当が試行前に照合し、後続で先行入力と往復更新の案内を検討する |
| G-08 | BAC                     | 入力不足。型は決定済み規則から前提・期待値・停止・再開を導くため、未決の会計方針や出力契約から合否を確定できない                                   | BAC-01〜04 と例外・再開の受入を保留する。店主・会計担当・税理士が試行前に BR/BPS の判断を確定してから期待値とシナリオを追加する                                                                        |
| G-09 | BR・BPS・BES・BAC の ID | 型をまたぐ規則の改善候補。BPS は product の authority なし、BAC は新規 ID に project authority を推奨し、sample の特例命名は個票の指定が必要だった | 本タスクでは PO 指定の `specdojo:kinuya-accounting-…-sample` を優先。後続で通し sample の共通命名と複数成果物の対象スラッグの規則を検討する                                                            |

### 横断確認の結果

- **ID・参照**: 最終 18 文書の ID は一意で、cli の既存 ID と衝突しない。74 個の wikilink、各 `rulebook`、`based_on` が実在する ID に解決することを機械確認した。未提供文書はバッククォートの ID として記載し、リンクで存在を装っていない。
- **用語**: 「日次の締めの結果」は販売管理が渡す入力、「仕訳記録」は会計側の正本、「月次締め記録」は試算表と対象期間・版、「月次出力記録」は出力対象と結果を指す。締めの確定・出力の成立・税理士側の取込を混同していない。ただし状態・データ辞書との意味の照合は G-05・G-07 が未解消である。
- **目的からの追跡**: BV-01 → P-01/P-01-01 → 日次 BR/BPS/BES → AC-01/BAC-01、BV-02 → P-02/P-02-01 → 月次一式 → AC-02/BAC-02、BV-03 → P-03/P-03-01 → 年度一式 → AC-03/BAC-03、BV-04 → P-04/P-04-01 → 出力一式 → AC-04/BAC-04 を照合した。各成果は CDFD 表・図・主要入出力表と BPS の同じプロセス ID で対応する。
- **変更波及**: 追加した出力の価値、境界、正本、判断、手順、出来事、受入まで参照が続くことを確認した。税理士側の受領形式と失敗時処置は未決のままであり、波及確認の完了を業務受入の合格とは扱わない。
- **規約**: 全 sample の type と各 rulebook の成果物 type、draft、ファイル名と ID の一致、記入用プレースホルダなしを確認した。現行 sample、型の `sample` 欄、CHANGELOG、登録簿の行・ステータス、result は変更していない。

### 検証結果

- Prettier で cli の 18 文書と本個票を整形し、個票の markdownlint を実施した。
- cli の `npm run lint:md`、`npm run lint:fm` は成功した。
- cli の `npm run check:kata-column` は tsx の IPC 作成が EPERM となった。同一検査を共通規約にある代替起動 `node --import tsx src/specdojo.ts index kata-column --check` で実行し、成功した。
- `npx --no-install specdojo catalog validate --project prj-0001` は成功した。既存のプロダクト文書参照先に対する警告があるが、今回の個票・sample に起因するカタログエラーはない。加えて、新しい 18 sample が rulebook の `sample` 欄で宣言されていない警告が出る。これは現行の `sample` 欄を変更しないという PO の決定に伴うものであり、警告を消すための型変更は行わない。
- CLI の schema 検証、Mermaid などの指定済み親検証は runner に委ねる。索引は runner が生成するため、executor は `specdojo index build` も `specdojo build --only index` も実行していない。
- 再開時に、親の Mermaid 検証で失敗した CDFD 概要の円柱ノード 4 か所（仕訳記録・月次締め記録・年度決算書・月次出力記録）を `[("…")]` に修正した。18 sample の Mermaid 全 5 図を見直し、ほかに閉じの `)` と `]` の間の空白はないことを確認した。`npm run lint:mermaid` の再検証は pipeline の指定に従って cli の親 runner が実行し、その結果を正とする。

### 申し送り

1. 統合後、オーケストレーターが 18 文書を一式で grade する。新 sample は既存 rulebook の `sample` 欄からは選ばれないため、接頭辞付きの 18 ID を明示的に対象指定する。grade の起動は実 agent CLI・使用枠を要し、本 executor の対象外である。
2. G-01〜G-09 を、入力確認と型の改善に分けて後続 todo で扱う。特に STSD・データ辞書・イベント一覧を通しシナリオでいつ渡すか、BR/BPS の未決から BAC をどこまで進めるかを決める。第 1 周は未決を発見した成果であり、全件 grade pass や会計業務への利用承認を主張しない。
3. npm の新規取得とクリーン環境での install は DNS 制約により未確認。必要なら接続可能な環境で 0.19.1 を固定して再現する。実際の文書生成には導入済みの npm 版 0.19.1 を使用済みである。
4. 再開後の cli の親検証で `npm run lint:mermaid` の成功を確認する。executor は指定済み親検証を重複実行せず、構文修正と同種の誤りの確認までを担当した。

### CHANGELOG に書く事項

区分: Added。文案: 「駄菓子屋きぬやの会計業務について、日次仕訳から月次締め・年度決算までと、税理士向け月次出力の追加を追える通しの draft sample を追加。」

オーケストレーターの確かめ（2026-12-20）: 1 回目は親の検証の lint:mermaid で止まった（cdfd-overview の図で `[("…") ]` の空白）。直す場所を示して executor から再開し、2 回目で通った。親の検証は cli の lint-md・lint-fm・lint-mermaid・lint-d2・validate-schema・test-docs がすべて通った（check:kata-column は executor が代わりの起動で確かめた）。18 文書（prj 3・CDFD 2・BR 4・BPS 4・BES 4・BAC 1）がすべて draft で samples の直下にあり、grade の未採点の一覧にちょうど 18 件として出ることを確かめた。使った版は npm の specdojo 0.19.1。cli の develop に --no-ff で取り込んだ。完了条件の「統合の後の grade」は、実行中の run が終わってから流す。

統合の後の grade（2026-12-20、codex の review executor、run-id kinuya-samples-grade-1220）: 18 文書のうち pass 12・needs-work 6（bac 71、bes-export 74、bes-monthly 81、bps-annual 81、cdfd 83、cdfd-overview 87）。major は 21 件。多くは「会計方針・期待値・権限・受領契約・状態の定義が未提供のため、合否や確定の条件を判定できない」という指摘で、シナリオに具体値を与えずに未提供と書いた結果である。ほかに cdfd が型の求める D2 ではなく Mermaid で図を描いている指摘がある。オーケストレーターの見立て: sample は完成した成果物の最小例のため、2 周目は具体値（会計方針・金額の例・権限・税理士への受け渡しの契約）をシナリオの事実として与えるか、_ASSUMPTION_ で具体値を置くかを indie に決めてもらい、CDFD は D2 で描く。close は indie の判断を待つ。

## 6. 関連ドキュメント

- [[prj-0001:pjr-pn15-scenario-sample-plan|PJR-PN15 題材と作成条件の決定]]
- [[prj-0001:pjr-fftx-scenario-sample|PJR-FFTX 通しの sample]]
- [[specdojo:kinuya-accounting-prj-overview-sample|きぬや会計の概要・文書の目次]]
