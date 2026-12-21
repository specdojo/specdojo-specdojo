---
specdojo:
  id: prj-0001:pjr-r2se-kinuya-accounting-run1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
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
- 2 回目のシナリオ（indie の判断、2026-12-21）: 駄菓子屋きぬやは個人事業（店主ひとり、家族の手伝いあり）。年の売上は約 600 万円で免税事業者。今は白色申告で、クラウド会計への移行を機に青色申告（65 万円控除）を目指す。売上は現金だけ（販売管理はキャッシュレス決済を扱わない）、仕入は問屋から現金と月末払い、つけ（後払い）は販売管理で管理する。今は手書きの現金出納帳・売上帳・経費帳と領収書を月末に税理士へ渡し、税理士が記帳と申告をしている。税理士が 2027 年 6 月に引退し、後を継ぐ息子はクラウド会計サービスの利用を条件にしている。2026 年分の申告（2027 年 3 月 15 日まで）は今の税理士が手書きのまま行い、帳簿は 2027 年 1 月 1 日からクラウド会計で付ける。きぬやのシステムは、販売管理の日次の締めの結果を月ごとにクラウド会計の仕訳の取り込み形式で渡す。製品名は出さず「クラウド会計サービス」と一般化する。データ移行設計の型も作る。
- 取り込みの仕様の性質（オーケストレーターが公式の使い方ガイド <https://biz.moneyforward.com/support/tax-return/guide/import-books/ib01.html> で確かめた、2026-12-21）: 仕訳帳を CSV で取り込める。指定のサンプルフォーマットを使う。必須は取引日（yyyy/MM/dd）・勘定科目・金額で、ほかに取引 No（単一仕訳と複合仕訳の区別）、借方と貸方の補助科目・税区分、摘要（200 字まで）などがある。取り込めるのは今の会計年度の取引だけ。取り込むたびに新しい仕訳として登録され、登録済みの仕訳は更新できない。登録の無い勘定科目は、取り込み時に追加か変換を選ぶ。ページに再利用の条件の記載は無いため、テンプレートは写さず性質だけを前提に使う。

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

### 2 回目（2026-12-21、indie の判断でシナリオを確定して作り直す）

- 前提: 1 回目の 18 文書は、シナリオに具体値が無く「未提供」が多かったため grade で 6 件が needs-work になった。2 回目は、入力の「2 回目のシナリオ」の事実を使い、**作り直す**（1 回目の文書の手直しではない）。1 回目の文書は、2 回目の一式で置き換える。名前が変わる文書は 1 回目のファイルを消す（`git rm`）。
- 題材の位置づけを変える: きぬやのシステムは会計システムそのものではなく、販売管理の日々の締めの結果を、クラウド会計サービスの仕訳の取り込み形式で月ごとに渡す「橋渡し」と、手書きの帳面からクラウド会計への移行を扱う。仕訳の帳簿・試算表・決算書・申告はクラウド会計サービスと税理士が担い、作らない（範囲の文書に「作らない判断」として書く）。
- 作る型と順: prj（概要・範囲・成功基準と受入条件）→ CDFD（全体概要と、必要ならグループ別）→ BR → BPS → BES → データ移行設計（dmd）→ BAC。BR・BPS・BES の数と切り分けは、橋渡しと移行の業務に合わせて決める（1 回目の日次・月次・年度・出力の 4 系統にそろえなくてよい）。
- 具体値: 入力の「2 回目のシナリオ」の値（事業の形・規模・申告・お金の流れ・今の運用・きっかけ・移行の時期）を事実として使い、「未提供」と書かない。シナリオに無い細部（勘定科目の対応、金額の例、締めの日など）は、駄菓子屋として無理のない具体値を `_ASSUMPTION_` で置き、BR・BAC の期待値をその値で判定できる形にする。税・会計の制度は一般的な範囲にとどめ、断定しすぎない。
- 製品名は出さず「クラウド会計サービス」と一般化する。取り込みの形式は、公式に公開されている取り込みの仕様の性質（入力の「取り込みの仕様の性質」）だけを前提として使い、テンプレートの列の並びを写さない。とくに「取り込むたびに新しい仕訳になり、登録済みの仕訳は更新できない」「今の会計年度の取引だけ取り込める」を、二重の取り込みの防止・訂正（打ち消しの仕訳）・年をまたぐ扱いとして BR・BES・BAC に反映する。
- 販売管理は現金販売だけを扱い、キャッシュレス決済は扱わない（`samples/bac-sample.md`）。つけ（後払い）は販売管理が管理する。
- 図: CDFD は D2 で描く（型の求めるとおり）。Mermaid を使わない。
- 置き場・名前・frontmatter は 1 回目と同じ規則（`samples/` の直下、`kinuya-accounting-<型の名前と対象>-sample.md`、`specdojo:kinuya-accounting-…-sample`、status は draft）。cli の `packages/docs-site/.vitepress/sidebar-config.ts` の「通しの例: きぬやの会計」の群の項目を、2 回目の一式と読む順に合わせて直す（ここは保護されていない）。
- 個票の対応結果に、2 回目の「実行条件とシナリオ」「成果物と読む順番」「型ごとの迷い・不足」（1 回目の G-01〜G-09 のうち解消したもの・残ったもの、新しく気づいたもの）「横断確認の結果」を、1 回目の記録とは別の小見出しで書く。型そのものは直さない。
- 検査: cli で `npm run lint:md`、`npm run lint:fm`、`npm run validate:schema`、`npm run check:kata-column`、`npm run lint:d2` を通す。`docs:build` は親の runner が統合の前に流すので、executor が流せなくても incomplete にしない。統合の後にオーケストレーターが一式を grade する。
- `CHANGELOG.md`・`package.json` と保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。

### 3 回目（2026-12-21、indie の依頼で 2 回目の needs-work を直す）

- 対象は 2 回目の grade（run-id `kinuya-samples-grade-r2-1221`）で needs-work になった 7 文書: `kinuya-accounting-bac-sample.md`・`kinuya-accounting-bps-import-reconciliation-sample.md`・`kinuya-accounting-bps-advisor-report-sample.md`・`kinuya-accounting-br-journal-mapping-sample.md`・`kinuya-accounting-cdfd-overview-sample.md`・`kinuya-accounting-dmd-opening-balance-sample.md`・`kinuya-accounting-prj-scope-sample.md`。指摘は project の `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.kinuya-accounting-<名前>-sample.yaml` の findings を読む。
- 直す範囲: 各文書の major と、明らかな誤りの minor を直す。指摘に合わせるために別の文書の判断を変える必要があれば、参照先の文書も最小限で直し、直した理由を対応結果に書く。新しい章や説明を足して文書を大きくしない。繰り返しの指摘は、まとめる・参照に置き換えるで直す。
- 主な直し（記録の findings が正）: BAC は受入の保留の理由・解く条件・確認者をはっきりさせ、繰り返しを共通前提へまとめる。取り込みの照合の BPS は受入例を締めごとの判定（照合済み・二重登録・未登録）に合わせる。税理士への報告の BPS は照合できないときの例外（止める範囲・再開の条件）を受入の観点で確かめられるようにする。仕訳への変換の BR は現金過不足の許す範囲と異常な値の扱いを決める（`_ASSUMPTION_` で具体値を置いてよい）。CDFD 全体概要は図と表の読取線のずれを直し、繰り返しをまとめる。
- 直さない指摘: `dmd-opening-balance` の「元入金を資産から負債を引いて求めると資産＝負債＋元入金を満たさない」という major は採点の誤り（元入金＝資産−負債は資産＝負債＋元入金と同じ式）。式は変えず、必要なら「資産＝負債＋元入金を満たすように、元入金を資産−負債で求める」と式の意味が読み違えられない一文にとどめる。`cdfd-overview`・`prj-scope` の「本文の大きさの指標」は 1 回目の版からの増え方を見たもので、作り直しでは当てはまらないため、それだけを理由に削らない。
- pass の 11 文書は変えない（直しの波及で参照を合わせる場合を除く）。メニューは文書名が変わらない限り変えない。
- 個票の対応結果に「3 回目」の小見出しで、文書ごとに直した指摘・直さなかった指摘と理由を書く。
- 検査: cli で `npm run lint:md`、`npm run lint:fm`、`npm run validate:schema`、`npm run lint:d2` を通す。`docs:build` は親の runner が流すので、executor が流せなくても incomplete にしない。統合の後にオーケストレーターが 7 文書を grade し直す。
- `CHANGELOG.md`・`package.json` と保護された設定は変えない。

## 4. 作業内容

| No  | 作業                                   | 担当               | 状態 | メモ                                                                                                                                              |
| --- | -------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 独立環境の初期化とシナリオ固定         | BA                 | done | npm 配布版 0.19.1 を使用。作業場所・再取得制約は対応結果に記録                                                                                    |
| 2   | 型だけから初回一式を作成               | BA                 | done | prj 3、CDFD 2、BR 3、BPS 3、BES 3、BAC 1 の計 15 文書                                                                                             |
| 3   | 月次出力の変更と保存                   | BA                 | done | CH-01 を投入し、最終 18 文書を cli の samples/ 直下へ保存                                                                                         |
| 4   | 横断確認と型・入力の不足記録           | BA                 | done | ID・参照・用語・追跡・変更波及を確認。未決事項を隠さず記録                                                                                        |
| 5   | 整形・静的検査                         | BA                 | done | executor の検査結果を下記に記録。親検証は runner が実行                                                                                           |
| 6   | 統合後の一式 grade                     | オーケストレーター | done | 2026-12-20 にオーケストレーターが実施（pass 12・needs-work 6）。下の記録のとおり                                                                  |
| 7   | 2 回目: シナリオの確定と実行条件       | BA                 | done | 入力の「2 回目のシナリオ」を事実として使い、細部は `_ASSUMPTION_` で置いた。`specdojo init` は sandbox で起動できず、シナリオメモだけを書いた     |
| 8   | 2 回目: 型だけから初回の一式を作り直し | BA                 | done | prj 3、CDFD 3、BR 2、BPS 3、BES 2、DMD 1、BAC 1 の 15 文書                                                                                        |
| 9   | 2 回目: 途中の変更 CH-01 を入れる      | BA                 | done | 新規 3 文書（BR・BPS・BES）と既存 9 文書の手直しで 18 文書                                                                                        |
| 10  | 2 回目: 1 回目の 13 文書を消す         | BA                 | done | オーケストレーターが cli の作業場所で `git rm` した。再開した executor が、残った文書・サイドバー・本個票に消した ID への参照が無いことを確かめた |
| 11  | 2 回目: サイドバーの群を直す           | BA                 | done | `cli:packages/docs-site/.vitepress/sidebar-config.ts` の「通しの例: きぬやの会計」                                                                |
| 12  | 2 回目: 横断確認と型の不足の記録       | BA                 | done | 下の 2 回目の記録のとおり                                                                                                                         |
| 13  | 2 回目: 検査                           | BA                 | done | `check:kata-column` は executor が通した。lint・schema・d2 は親の runner の検査を正とする                                                         |
| 14  | 2 回目: 統合後の一式 grade             | オーケストレーター | open | 実 agent CLI と使用枠を要する統合後の作業。executor からは起動しない                                                                              |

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
2. [[specdojo:kinuya-accounting-cdfd-overview-sample|CDFD 全体概要]] → CDFD 会計グループ（`specdojo:kinuya-accounting-cdfd-sample`、2 回目で削除）。一つのグループ内に日次・月次・年度・出力の領域を置き、グループ横断 CDFD は非該当とした。
3. 下表の BR → BPS → BES → BAC。初回作成時に後続の BES を必要とした箇所は ID を予約し、一式保存時に参照を照合した。表の 12 文書は 2 回目で削除したため、ID をインラインコードで残す（BAC は 2 回目で上書き）。

| 対象     | BR（判定）                                     | BPS                                                     | BES                                                                      |
| -------- | ---------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------ |
| 日次     | `specdojo:kinuya-accounting-br-daily-sample`   | `specdojo:kinuya-accounting-bps-daily-sample`（仕訳）   | `specdojo:kinuya-accounting-bes-daily-sample`（日次仕訳が確定した）      |
| 月次     | `specdojo:kinuya-accounting-br-monthly-sample` | `specdojo:kinuya-accounting-bps-monthly-sample`（締め） | `specdojo:kinuya-accounting-bes-monthly-sample`（月次締めが確定した）    |
| 年度     | `specdojo:kinuya-accounting-br-annual-sample`  | `specdojo:kinuya-accounting-bps-annual-sample`（決算）  | `specdojo:kinuya-accounting-bes-annual-sample`（年度決算書が確定した）   |
| 月次出力 | `specdojo:kinuya-accounting-br-export-sample`  | `specdojo:kinuya-accounting-bps-export-sample`（出力）  | `specdojo:kinuya-accounting-bes-export-sample`（月次データが出力された） |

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

### 2 回目: 実行条件とシナリオ

- 完了条件は第 3 節の「2 回目」の小節を採用した。1 回目の文書の手直しではなく、型（cli の `docs/ja/specdojo/` の rulebook・template と、BR・DMD の recipe）だけを読んで作り直した。今の sample の本文は手本として読んでいない（`samples/bac-sample.md` は、現金販売だけを扱う前提の参照先として ID と対象外の行だけを確かめた）。
- 使った specdojo は、project の `node_modules` に入っている npm の `specdojo@0.19.1`。cli の worktree の `npm run check:kata-column` の出力でも 0.19.1 を確かめた。cli の commit は executor の sandbox で `git log` が許可されず記録できなかった。
- 作業場所は git 管理外の `tmp/scenario/kinuya-accounting/` で、シナリオメモ `scenario-memo.md`（目的・関係者・制約・範囲・販売管理との境目・途中の変更）を書いた。`specdojo init` と `mkdir`・`cp`・`rm` は sandbox で許可されず、init した作業場所と変更前の写しは作れなかった。変更前後は下の表で残す。
- 題材の位置づけ: きぬやのシステムは、販売管理の日次の締めの結果をクラウド会計サービスの取り込み形式で月ごとに渡す橋渡しと、手書きの帳面からの移行を扱う。仕訳帳・試算表・決算書・申告書は「作らない判断」としてスコープ外に書いた。仕入・経費はシナリオに渡し方が無いため、店主がクラウド会計サービスへ直接入力すると `_ASSUMPTION_` で置いた。
- シナリオに無い具体値は `_ASSUMPTION_` で置いた。主なもの: 1 月の営業日 24 日（日曜と 1 月 1〜3 日が休業）、1 月の締めの合計（現金売上 480,000 円・つけ売上 12,000 円・つけの入金 9,600 円・現金不足 50 円・現金過剰 30 円、仕訳 42 件、借方合計 501,680 円）、勘定科目（現金・売上高・売掛金（補助科目 つけ）・雑損失・雑収入）、開始残高（現金 85,000 円・普通預金 420,000 円・売掛金 23,400 円・買掛金 61,000 円・商品 150,000 円、元入金 617,400 円）、月の作業時間のベースライン月 6 時間。免税事業者の税区分は `_UNDECIDED_`（後継の税理士が 2026 年 12 月に決める）とした。
- 取り込みの仕様の性質は、二重の取り込みの防止（判定 I-04）、訂正の打ち消し（I-05）、二重に登録された分の打ち消し（I-06）、年度外（I-01・I-05、12 月分は年度を切り替える前に取り込む）、登録の無い勘定科目では追加も変換も選ばずにやめる（E-02-01）として反映した。列の並びは写していない。
- 途中の変更 CH-01: 後継の税理士が、月ごとに取り込みの結果とつけ残高の一致を確かめたいと求めた、として「月次で税理士に渡すデータの出力」を「税理士への月次の確認資料」（領域 P-04）として足した。

### 2 回目: 成果物と読む順番

すべて `cli:docs/ja/specdojo/samples/` の直下に、`kinuya-accounting-<型の名前と対象>-sample.md`、ID は `specdojo:` とファイル名の拡張子以外、status は draft で置いた。サイドバーの群も同じ順に直した。

1. prj: [[specdojo:kinuya-accounting-prj-overview-sample|概要]] → [[specdojo:kinuya-accounting-prj-scope-sample|スコープ]] → [[specdojo:kinuya-accounting-prj-success-criteria-and-acceptance-criteria-sample|成功基準と受入条件]]。
2. CDFD（D2）: [[specdojo:kinuya-accounting-cdfd-overview-sample|全体概要]] → [[specdojo:kinuya-accounting-cdfd-bridge-sample|橋渡し]] → [[specdojo:kinuya-accounting-cdfd-migration-sample|移行]]。
3. 月次の仕訳ファイル: [[specdojo:kinuya-accounting-br-journal-mapping-sample|BR 仕訳への変換]]、[[specdojo:kinuya-accounting-br-monthly-import-content-sample|BR 取り込みに含める仕訳]]、[[specdojo:kinuya-accounting-bps-monthly-journal-file-sample|BPS]]、[[specdojo:kinuya-accounting-bes-journal-file-issued-sample|BES]]。
4. 取り込みの照合: [[specdojo:kinuya-accounting-bps-import-reconciliation-sample|BPS]]、[[specdojo:kinuya-accounting-bes-import-reconciled-sample|BES]]。
5. 税理士への月次の確認資料（CH-01）: [[specdojo:kinuya-accounting-br-receivable-check-sample|BR]]、[[specdojo:kinuya-accounting-bps-advisor-report-sample|BPS]]、[[specdojo:kinuya-accounting-bes-advisor-report-sent-sample|BES]]。
6. 開始残高の移行: [[specdojo:kinuya-accounting-bps-opening-balance-sample|BPS]]、[[specdojo:kinuya-accounting-dmd-opening-balance-sample|データ移行設計]]。
7. [[specdojo:kinuya-accounting-bac-sample|業務受入条件]]（BAC-01〜BAC-08）。

1 回目だけにあった 13 文書（`kinuya-accounting-cdfd-sample` と、`br`・`bps`・`bes` の `daily`・`monthly`・`annual`・`export`）は、2 回目の一式で置き換えた。executor の sandbox で消せなかったため、オーケストレーターが cli の作業場所で `git rm` した。再開した executor が、残った文書・サイドバー・本個票に消した ID への wikilink が無いことを確かめた。名前の変わらない 5 文書（prj 3・`cdfd-overview`・`bac`）は上書きした。

### 2 回目: 変更 CH-01 の前と後

初回の一式は 15 文書（上の 1〜4・6・7 から CH-01 の 3 文書を除いたもの）。CH-01 で型から直す文書を、各型の「位置づけ」「改訂時の追従対象」（CDFD）と BPS の出力・BES の「確定後の処理を委ねる先」から特定した。

| 文書                         | 変更前                            | 変更後・理由                                                                                                           |
| ---------------------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| prj 概要                     | 価値仮説 3、実現したいこと 3      | 税理士の求めを必要性に、価値仮説 4・実現したいこと・短期指標「月次の確認」・依存条件を足した                           |
| prj スコープ                 | 対象業務 3、対象システム 5        | 対象業務と対象システム（確認資料・共有フォルダ）を足し、顧客ごとの明細のスコープ外を税理士へ広げ、変更の記録先に CH-01 |
| 成功基準と受入条件           | BV-01〜03、SC-01〜03、AC-01〜05   | BV-04・SC-04・AC-06 を足し、判定の範囲と手順を直した                                                                   |
| CDFD 全体概要                | 3 領域、ストア 6                  | P-04 を橋渡しグループへ、ストア「月次の確認資料」と後継の税理士への線を足した                                          |
| CDFD 橋渡し                  | P-01〜P-02、図 2                  | P-04-01・P-04-02、図 5.3、入出力 6.3、例外 E-04-01、ストアの読み書きを足した                                           |
| CDFD 移行                    | 橋渡しの縦の線の見出し P-01〜P-02 | 見出しを全体概要と同じ表示に直し、売掛金の開始残高が P-04-01 の前提になることを注記した                                |
| BPS 取り込みの照合           | 出力の後続処理は次の月の作成だけ  | 確認資料の起動を足した                                                                                                 |
| BES 月次の取り込みを照合した | 委ねる先は判定だけ                | 確認資料の作成を委ねる先に足した                                                                                       |
| BAC                          | BAC-01〜07                        | BAC-08 と根拠・確認者・業務価値の対応を足した                                                                          |
| 新規 3 文書                  | なし                              | BR つけ残高の照合、BPS 税理士への月次の確認資料、BES 月次の確認資料を税理士へ渡した                                    |

BR 2 本（仕訳への変換・取り込みに含める仕訳）、BPS 月次の仕訳ファイル・開始残高、BES ファイルを確定した、DMD は CH-01 で意味を変える必要がないと判断した。ただし横断確認で見つけた食い違い（照合が不一致の月の後に次の月を作ってよいか）を直すため、BR 取り込みに含める仕訳の I-03・Y-02 と BPS 月次の仕訳ファイルの前提条件を「前の月の照合が終わっている（締めごとに照合済み・二重の登録・未登録のどれかが残る）」に直した。

### 2 回目: 型ごとの迷い・不足

1 回目の G-01〜G-09 の扱いと、新しく気づいた点。型そのものは直していない。

| ID   | 型                 | 2 回目の扱い | 内容・次のアクション                                                                                                                                                                                                                                                                                    |
| ---- | ------------------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| G-01 | prj 概要           | 解消（入力） | 具体値を与えると、ベースラインと判定時期まで書けた。recipe 側の不足ではなく入力の不足だった                                                                                                                                                                                                             |
| G-02 | prj 範囲           | 解消（入力） | 期日・移行の時期が入力にあり、対象期間を日付で書けた                                                                                                                                                                                                                                                    |
| G-03 | 成功基準と受入条件 | 解消（入力） | 目標値と確認者・承認者を役割名で置けた                                                                                                                                                                                                                                                                  |
| G-04 | CDFD 概要          | 残る         | 「CDFD」の指定だけでは全体概要・グループ別・ユースケース別のどれを作るかが型から決まらず、三つの rulebook を読み比べた。通しで作るときの型の選び方の案内を足す                                                                                                                                          |
| G-05 | CDFD 詳細          | 残る         | 状態遷移の参照に STSD の ID が要るが、作る順に STSD が無い。`stsd-closing-import` を未作成の ID で置いた                                                                                                                                                                                                |
| G-06 | BR                 | 解消（入力） | 判定例を具体値で置け、期待値を判定できた                                                                                                                                                                                                                                                                |
| G-07 | BPS・BES           | 残る         | BES は上位の一覧（`bes-index-accounting`）、事実データはデータモデル（`dm-accounting`）を求めるが、作る順に無い。未作成として置いた                                                                                                                                                                     |
| G-08 | BAC                | 大部分解消   | 期待値を数値で判定できる形にした。税区分の `_UNDECIDED_` が BAC-01〜05 の開始を止める点だけ残る（入力の論点）                                                                                                                                                                                           |
| G-09 | ID                 | 残る         | BAC の rulebook は新規 ID に project の authority を勧め、sample の特例は個票の指定に頼った。DMD も同じ                                                                                                                                                                                                 |
| G-10 | DMD                | 新規         | rulebook・template がテーブル・増分基準・`run_id`・ジョブと、上位の `dmd-index`・`mip-index`・`mtp-<term>` を前提にしており、紙の帳面からの手入力の移行では列の読み替えが要った（`run_id` を「手順の回」に）。`<term>` を用語集のキーにする規則も、作る順に用語集が無い。小さな移行の書き方の案内を足す |
| G-11 | CDFD 詳細（D2）    | 新規         | 起点のイベントを「起こした側」から引く決まりで、日付の到来のような起こした側の無い出来事の描き方が無い。P-03-01 の起点を外部主体からの受領に置き換えて避けた                                                                                                                                            |
| G-12 | CDFD 詳細（D2）    | 新規         | 条件で分かれた経路の番号の振り方はあるが、合流した後の番号の振り方が無い。合流後は続きの番号（11）にした                                                                                                                                                                                                |
| G-13 | CDFD 概要          | 新規         | 変更で領域を足すと、グループの領域 ID が連続しない（P-01〜P-02、P-04）。代表ノードの「範囲」の書き方が定まっていない                                                                                                                                                                                    |
| G-14 | BPS                | 新規         | 一つの領域のプロセスが別々の起点と成果を持つとき（P-03-01 と P-03-02〜03）、全プロセスを BPS で覆う必要があるかが型から分からない。P-03-01 は BPS を作らず前提条件で扱った                                                                                                                              |
| G-15 | prj 概要・スコープ | 新規         | 途中の変更の記録（CH-01）を残す場所が prj の型に無い。スコープの「スコープ変更方針」の記録先に書いた                                                                                                                                                                                                    |

### 2 回目: 横断確認の結果

- **ID・参照**: 新しい 18 文書の ID は一意で、ファイル名と一致する。新しい文書からの `specdojo:kinuya-accounting-…` の参照は 18 文書のどれかに解決することを grep で確かめた。未作成の文書は `stsd-closing-import`・`bes-index-accounting`・`dm-accounting`・`dmd-index`・`mip-index`・`mtp-opening-balance` をインラインコードで置いた。1 回目の 13 文書の ID は新しい ID と重ならない。
- **用語**: 日次の締めの結果・締めの版・照合済みの締め・二重の登録・未登録・打ち消しの仕訳・年度外・年度外の訂正・月次の確認資料を、BR・BPS・BES・BAC で同じ意味に使った。取り込み（登録）と照合（一致の確認）、資料を置くことと知らせることを別の出来事にした。
- **目的からの追跡**: BV-01 → P-01・P-02 → 2 本の BR → BPS 月次の仕訳ファイル・取り込みの照合 → BES 2 本 → AC-01〜03 → BAC-01〜05。BV-02 → P-03 → BPS 開始残高・DMD → AC-04 → BAC-06。BV-03 → 摘要の規則 M-05 → AC-05 → BAC-01・03・07。BV-04 → P-04 → BR つけ残高・BPS 確認資料・BES → AC-06 → BAC-08。
- **数値の整合**: 42 件・501,680 円・売上高 492,000 円、つけ残高 23,400 + 12,000 − 9,600 = 25,800 円、開始残高の資産 678,400 円 = 買掛金 61,000 円 + 元入金 617,400 円を、BR・BPS・DMD・BAC で突き合わせた。
- **変更の波及**: CH-01 の波及は上の表のとおり。P-04 の起点（照合したイベント）、前提（売掛金の開始残高）、受け手（後継の税理士）まで、CDFD・BPS・BES・BAC がつながることを確かめた。
- **規約**: 全 18 文書が draft で、type が各 rulebook の `deliverable_type` と一致する（prj は project、CDFD・BPS は flow、BR は rule、BES・BAC は requirement、DMD は data）。CDFD は D2 だけで描き、Mermaid を使っていない。今の sample と rulebook の `sample` の欄、`CHANGELOG.md`・`package.json`・保護された設定は変えていない。

### 2 回目: 検証結果

- cli の `npm run check:kata-column` は通った（`Up to date: docs/ja/specdojo/references/deliverables-reference.md`）。
- cli の `npm run lint:md`・`npm run lint:fm`・`npm run validate:schema`・`npm run lint:d2` は親の runner の検査に含まれるため、executor では流さず、親の結果を正とする。`d2` と prettier の直接の起動も sandbox で許可されなかった。表の整形は commit の hook の prettier に任せる。
- `docs:build` は親の runner が統合の前に流す。
- 再開時（13 文書の `git rm` の後）: cli の `docs/ja/specdojo/samples/` に残るきぬやの文書が 2 回目の 18 件だけであること、cli の `docs/`・`packages/docs-site/.vitepress/` と本個票に消した 13 文書の ID への wikilink が無いことを grep で確かめた。本個票の 1 回目の記録にあった消した文書への wikilink は、ID のインラインコードに置き換えた。

### 2 回目: CHANGELOG に書く事項

区分: Changed。文案: 「通しの例『きぬやの会計』を作り直した。販売管理の締めの結果をクラウド会計サービスへ月ごとに渡す橋渡しと、手書きの帳面からの開始残高の移行を、prj から BAC まで（CDFD は D2、データ移行設計を含む）の 18 の draft sample で示す。」

2 回目のオーケストレーターの確かめと grade（2026-12-21）: opus の executor が 18 文書（prj 3・CDFD 3・BR 3・BPS 4・BES 3・dmd 1・BAC 1）を作った。1 回目だけの 13 文書の削除は executor の sandbox で許されず、オーケストレーターが task worktree で git rm してから再開した。親の検証はすべて通り、cli の develop に --no-ff で取り込んだ。中身の確かめ: 未提供 0 件、製品名 0 件、図は D2 が 6 つで Mermaid 0、_ASSUMPTION_ の具体値が 20 か所。grade（run-id kinuya-samples-grade-r2-1221）は pass 11・needs-work 7（bac 77、bps-advisor-report 90、bps-import-reconciliation 86、br-journal-mapping 84、cdfd-overview 69、dmd-opening-balance 73、prj-scope 94）、平均点は 1 回目の 86.3 から 89.4、major は 21 件から 18 件。1 回目の主な原因（未提供の多さ）は解消した。2 回目の指摘は中身の整合（受入例と処理の定義のずれ、図の読取線の欠け、現金過不足の異常値、本文の大きさの増え方）が中心。注意: dmd-opening-balance の major 4 件（元入金を資産から負債を引いて求めると、資産＝負債＋元入金を満たさない）は採点の誤り。元入金＝資産−負債は資産＝負債＋元入金と同じ式であり、例の値も整合している。cdfd-overview と prj-scope の大きさの指標は、1 回目の版からの増え方を見ているもので、作り直しでは当てはまりにくい。grade の結果のフォルダには、1 回目だけの 13 文書の古い記録が残っている。

## 6. 関連ドキュメント

- [[prj-0001:pjr-pn15-scenario-sample-plan|PJR-PN15 題材と作成条件の決定]]
- [[prj-0001:pjr-fftx-scenario-sample|PJR-FFTX 通しの sample]]
- [[specdojo:kinuya-accounting-prj-overview-sample|きぬや会計の概要・文書の目次]]
