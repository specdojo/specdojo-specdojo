---
specdojo:
  id: prj-0001:pjr-y7tn-kata-pre-confirm-business
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-28T10:04:22Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-28T10:35:54Z"
  conclusion: 業務・データ・画面の型 9 種を読み、確定してよい 3 種、直してから確定 3 種、利用者が決める 3 種に分けた。
  derived_from:
    - PJR-SQNJ
---

# PJR-Y7TN 業務・データ・画面の型 9 種を、確定の前に読む

## 1. 概要

確定を判断するために、Fable で型を全文読み、確定してよいか・直すか・決めることがあるかを分ける。

## 2. 入力

- 対象の型は `bes-index`・`bps`・`cdfd-uc`・`dmd-index`・`dmd`・`cdsd`・`sf-index`・`uis`・`clis`
- 目的は、indie が型を確定（`ready`）するかを決めるための最後の読み込み。採点（grade）は合格済みで、採点の繰り返しは求めない。`ready` にするのは indie の判断の後で、この項目では行わない
- 1 つの型は、specdojo-cli の日本語の型のフォルダにある rulebook・recipe・sample・template の、ある物の組とする。無い物は、rulebook の宣言が省略なら「要るが、まだ無い」、`not-needed` なら「要らない」で、どちらも決定済みのため指摘しない
- 型の決まりの正本は [[specdojo:rulebook-authoring-standard]]・[[specdojo:recipe-authoring-standard]]・[[specdojo:sample-authoring-standard]]・[[specdojo:template-authoring-standard]]・[[specdojo:kata-guide]]

## 3. 完了条件

- 対象の型を 1 つずつ全文読み、次を確かめてある。
  - その型の成果物を初めて書く人（AI を含む）が、迷わず書けて、書いた物の良し悪しを判断できる。
  - rulebook・recipe・sample・template の間に矛盾が無い。sample が rulebook の決まりを満たす。
  - 隣の型と、書く内容の分担が重ならず、抜けが無い。用語と ID の決まりがそろっている。
  - 事実の誤り、実在しないコマンド・ファイル・項目への参照が無い。
  - 確定した後に変えると利用者が困る決まり（ID・ファイル名・必須の章・項目名）が、今のままでよい。
- 型ごとに「確定してよい」「直してから確定」「indie が決める」のどれかに判定し、1〜2 文の理由を付けてある。直す場所（ファイルと行）と直し方の案、選ぶことの選択肢とお勧めがある。
- 直してから確定にするのは、書く人が間違える、矛盾している、後から変えると困る、のどれかに当たるときだけにする。言い回しや好みの指摘は載せない。
- 指摘は、該当の箇所を読み直して正しいことを確かめてある。
- 対応結果に、型ごとの判定の表、直すことの一覧、型の要点（何を書く型か、主な決まり。型ごとに 2〜3 文）を書いてある。1 つの型を読み終えるたびに書き足す。
- 調べるだけで、個票のほかのファイルは変えない。`status` も変えない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                                                   | 担当 | 状態 | メモ                                                                                |
| --- | ---------------------------------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------- |
| 1   | 型の決まりの正本（記述標準 4 本と型の活用ガイド）を全文読む            | ARC  | done | 判定の基準にした                                                                    |
| 2   | 対象の型 9 種の rulebook・recipe・sample・template を 1 つずつ全文読む | ARC  | done | 計 24 ファイル。無い物は宣言どおりで、指摘していない                                |
| 3   | 指摘の箇所を読み直し、schema・実装・隣の型・参照先の実在と突き合わせる | ARC  | done | wikilink の参照先 29 件は全件実在。確かめた内容は対応結果の「確かめたこと」に書いた |
| 4   | 判定の表・直すことの一覧・indie が決めること・型の要点を対応結果に書く | ARC  | done | 個票のほかのファイルと `status` は変えていない                                      |

## 5. 対応結果

### 5.1. 型ごとの判定

パスは specdojo-cli のリポジトリの `docs/ja/specdojo/` からの相対で書く。

| 型          | 読んだ物                           | 判定           | 理由                                                                                                                                                                       |
| ----------- | ---------------------------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bes-index` | rulebook・sample                   | 確定してよい   | 行の切り出し・ID・列・個別仕様への詳細化の決まりが rulebook だけで判定でき、sample が全列と ID の形式を満たす。個別の `bes` とも ID の決まりがそろう                       |
| `bps`       | rulebook・recipe・sample・template | 直してから確定 | recipe の 4 か所が rulebook の章を読む前提で、recipe だけを読む進め方では BPS を作る組を選べない。lint のコマンドが、script の無い利用者のリポジトリでは動かない（F1・F2） |
| `cdfd-uc`   | rulebook・recipe・sample・template | 確定してよい   | 4 種の間で章・表の列・図の決まりがそろい、sample が全体概要の sample のケース ID・領域 ID・起点イベントの文言と一致する                                                    |
| `dmd-index` | rulebook・sample                   | indie が決める | 中身に矛盾は無い。必須の章の見出しに「（必須）」が入っており、確定すると利用者の文書の見出しとして固まる（D1）                                                             |
| `dmd`       | rulebook・recipe・sample・template | 直してから確定 | template の H1 が rulebook の H1 の決まりと食い違い、雛形から書くと決まりに合わない題名になる。recipe が sample へのリンクを持つ（F3・F4）                                 |
| `cdsd`      | rulebook・sample                   | 直してから確定 | rulebook が勧める `title` は Markdown の成果物の schema に無く、書くと Frontmatter の検査で落ちる。プロダクト仕様の ID の形が書かれていない（F5・F6）                      |
| `sf-index`  | rulebook・sample                   | 確定してよい   | 機能 ID・標準 6 列・人に残す判断の線引きが判定でき、sample が `sf`・`uis`・`bps` の sample と機能 ID・画面・領域 ID で一致する                                             |
| `uis`       | rulebook・sample                   | indie が決める | 画面ごとの中身は確定できる。`part_of` と改訂時の追従が指す「画面索引」に当たる型が無く、ID の形が決まっていない（D2）                                                      |
| `clis`      | rulebook・sample                   | indie が決める | コマンド群ごとの中身は確定できる。`part_of` と全体方針が指す「上位の索引」に当たる型が無く、`uis` と同じ決めごとが要る（D2）                                               |

### 5.2. 直すことの一覧

| No  | 型     | ファイルと行                                                       | 今の内容                                                                                 | 直し方の案                                                                                                                                                                                                                                                                                | 当たる理由                 |
| --- | ------ | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| F1  | `bps`  | `recipes/bps-recipe.md` 33・40・105・164 行                        | 「rulebook の『全体方針』に照らして」など、rulebook の章を読むよう指す文が 4 つある      | recipe の言葉で書く。33 行は「開始可否・担当の受け渡し・例外の処置のどれかが CDFD の記述だけでは決まらない組を選ぶ」。40 行は照合の順（参照先を正として照合し、仮置きの ID をリンクに替え、未決事項を外す）。105 行は例外が無いときに書く範囲と結論。164 行は ID・`type`・`rulebook` の値 | 書く人が間違える・矛盾     |
| F2  | `bps`  | `rulebooks/bps-rulebook.md` 145 行、`recipes/bps-recipe.md` 164 行 | 形式を `npm run lint:md` と `npm run lint:fm` で確かめる、と条件なしで書いている         | ほかの 8 種と同じ「文書の整形・lint はリポジトリの検証で扱う」に替える。コマンドを残すなら「同名の script を持つリポジトリでは」と条件を付ける                                                                                                                                            | 実在しないコマンドへの参照 |
| F3  | `dmd`  | `templates/dmd-template.md` 18 行                                  | H1 が `# _DELIVERABLE_NAME_`。rulebook 47 行は `# データ移行設計: <対象名>` と決めている | `# データ移行設計: _TARGET_NAME_` に替える。カタログの名前をそのまま H1 にしたいなら、逆に rulebook 47 行の決まりを外す                                                                                                                                                                   | 矛盾                       |
| F4  | `dmd`  | `recipes/dmd-recipe.md` 18 行                                      | 「完成例は sample を参照する」と wikilink で指し、文書の `type` の説明も置いている       | この箇条書きを「成果物の H1 は `# データ移行設計: <対象名>` とする」だけにする                                                                                                                                                                                                            | 矛盾                       |
| F5  | `cdsd` | `rulebooks/cdsd-rulebook.md` 38 行                                 | 「`title` を併記する場合は H1 と意味を一致させます」                                     | この句を消し、「表示名は対象領域が分かる H1 に置きます」で終える                                                                                                                                                                                                                          | 書く人が間違える           |
| F6  | `cdsd` | `rulebooks/cdsd-rulebook.md` 33 行                                 | 文書 ID の形がプロジェクト成果物（`<project-id>:cdsd-<term>`）だけ                       | 「プロダクト仕様の成果物は `cdsd-<term>`、プロジェクト固有の成果物は `<project-id>:cdsd-<term>`」とし、`dmd`・`uis`・`clis` と同じ書き方にそろえる                                                                                                                                        | 後から変えると困る         |

F1 と F4 の根拠は [[specdojo:recipe-authoring-standard]] の `記述ガイド` で、recipe の本文に rulebook・sample への参照を置かない、と決めている。同じ進め方で読まれる `cdfd-uc` の recipe には、この参照が無い。

判定の理由には入れていないが、`cdsd` を直すときに一緒に直せる点が 1 つある。`rulebooks/cdsd-rulebook.md` 120・121・123 行の禁止事項は、理由の欄が `-` のままである（[[specdojo:rulebook-authoring-standard]] の `禁止事項の章の形` は 1 行に 1 つの理由を求める）。

### 5.3. indie が決めること

| No  | 型            | 決めること                                                                                                                                        | 選択肢                                                                                                                                                                                            | お勧め                                                                                                                                                                                                    |
| --- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | `dmd-index`   | 必須の章の見出し「関連ドキュメント（必須）」（`rulebooks/dmd-index-rulebook.md` 55 行、`samples/dmd-index-sample.md` 66 行）をこのまま確定するか  | A: 今のまま確定する。B: 「関連ドキュメント」に改める                                                                                                                                              | B。「（必須）」は見出しに要らない注記で、`dmd` の同じ役目の章は「関連ドキュメント」である。直すのは 2 行で、確定の後に変えると利用者の `dmd-index` の見出しを直させることになる                           |
| D2  | `uis`・`clis` | 画面とコマンド群の索引（`rulebooks/uis-rulebook.md` 26・47 行の「画面索引」、`rulebooks/clis-rulebook.md` 25・57 行の「上位の索引」）をどう扱うか | A: 型は後で作ると決め、ID の形（`uis-index`・`clis-index`）だけを今の rulebook の命名の章に予約として書く。B: 今のまま確定する。C: 索引への言及を「索引を作る場合は」に弱め、型を作るかは決めない | A。`bes-index`・`dmd-index`・`sf-index` と同じ形で、`clis` の sample も `kinuya-clis-index` と書いている。索引の型は同梱のカタログの雛形にも無く、今のままでは書く人が `part_of` に何を書くか決められない |

### 5.4. 型の要点

- `bes-index`: 全体概要の概念データフロー図のプロセス領域を起動する出来事を、1 行 1 出来事で過去形の一覧にする入口の型。列は 8 つで順を固定し、イベント ID は `bes-<event>`、廃止した行は残して ID を再利用しない。1 行で発生の境界や条件を判定できない出来事だけを個別の `bes` へ詳細化する。
- `bps`: 1 つのプロセス領域に属し、共通の起点と業務成果を持つ流れを、トリガー・前提条件・入力・処理・出力・例外・検証の 8 章で書く型。ID は `bps-<term>`、文書の中の ID は `T-01`・`S-01`・`E-01`。ルール・イベント・状態・データは対応する仕様を正本として参照し、領域をまたぐ順序は `cdfd-uc` に任せる。
- `cdfd-uc`: 全体概要が選んだケース（`C-<nn>`）1 つの流れを、役割の表とシーケンス図で示す型。ID は `cdfd-uc-<topic>`。順序の正本は図で、例外時の戻りは重要度で絞らず別の図にすべて描き、引き渡しの表・条件のイベント・独自の凡例は置かない。
- `dmd-index`: データ移行の共通方針・`run_id` の規約・検証の共通方針・対象の一覧を 6 章で固定し、対象別の `dmd-<term>` へ導く入口の型。ID は `dmd-index`。小さな移行では作らなくてよい。
- `dmd`: 対象ごとのデータ移行を、対象データ・マッピング・変換・除外・手順・所要時間・再実行性・検証の 10 章（見出しと順を固定）で書く型。ID は `dmd-<term>`。合格基準は差分 0 か許容差で書き、手入力の移行でも章と列を省かず読み替える。
- `cdsd`: 業務で保持・参照する情報のまとまりを、管理単位ごとに一覧（標準 6 列、順を固定）・正本区分と更新責務・関連仕様と検証の 5 章で書く型。ID は `cdsd-<term>`。項目の意味は業務データ辞書、流れは CDFD、保管場所は保管場所一覧に任せる。
- `sf-index`: 業務プロセス領域を起点に、システムが担う機能の全体構成と一覧を書く入口の型。ID は `sf-index`、機能 ID は `SF-<AREA>-<NN>` で再利用しない。一覧は標準 6 列で要約にとどめ、人に残す判断は機能に数えず、詳細は個別の `sf-<term>` に任せる。
- `uis`: GUI の 1 画面を、表示項目・操作・遷移・バリデーション・エラー表示と利用者の次の手の章で書く型。ID は `uis-<term>`。入力の条件とエラー時の回復はそれぞれ 1 つの章を正とし、配置や色などの見た目はデザインシステムに任せる。
- `clis`: システムが提供する CLI のコマンド群を、操作の流れ・コマンド参照・入力情報と出力情報・終了コードと次の手で書く型。ID は `clis-<kebab-case>`。構文と引数はコマンドリファレンス、データの中身は schema や連携契約を正本とし、システムが外部コマンドを呼ぶ契約は `ifx-cmd` に任せる。

### 5.5. 確かめたこと

- 完了条件の 5 つの観点（初めて書く人が書けて判断できる、4 種の間に矛盾が無い、隣の型と分担・用語・ID がそろう、事実の誤りや実在しない参照が無い、確定後に変えると困る決まりが今のままでよい）を、型ごとに全文を読んで確かめた。上の表に無い点は、問題が見つからなかった。
- 対象の型が wikilink で指す文書 ID 29 件は、すべて `docs/ja/specdojo/` に実在する。章の名前で指す参照のうち、`mip-index` の「下流の成果物を作らない移行」、コマンドリファレンス（exec）の「実行する」と `exec status` は実在する。
- F2: `src/init/init.ts` の `selectParentValidations` は、`package.json` に既にある script を選ぶだけで、`lint:md`・`lint:fm` を作らない。[[specdojo:id-and-file-naming-standard]] も `npm run lint:fm` に「同名の script を持つリポジトリ」という条件を付けている。
- F5: `docs/specdojo/schemas/v1/deliverable-frontmatter.schema.yaml` は `specdojo:` の下で未定義の項目を許さず、共通の schema と合わせても `title` を持たない。
- D2: `uis-index`・`clis-index` という ID の型・雛形・カタログの項目は `docs/ja/specdojo/` に無い（`clis` の sample の `kinuya-clis-index` という仮の名前だけがある）。同梱の `dct-user-interface-model-template.yaml` の成果物は `uis-<term>` と `bds-<term>` だけである。一方、prj-0001 のカタログ（`dct-user-interface-model.yaml`）は `clis-index` を成果物として既に宣言し、索引用の rulebook が未整備のため rulebook を宣言していない、と注記している。
- sample どうしの対応: `bes-index` の 10 行は全体概要の sample の `P-01`〜`P-10` と 1 対 1 で、起点イベントの文言の差 1 件（`P-03`）は sample が未決事項として書いている。`bps` の sample のトリガーは `bes-stock-below-threshold` の事実データと一致する。`sf-index` の `SF-POS-01` は `sf` の sample と `uis` の sample が同じ機能・画面として指している。
- `template` の Frontmatter の雛形が `based_on` に `cdfd-overview` を固定で持つ点（`cdfd-uc`）は、全体概要の ID が `cdfd-overview` に固定で、グループ別の `cdfd` の template も同じ形のため、指摘にしていない。

### 5.6. 残課題

- F1〜F6 の直しと、D1・D2 の決定の反映は、この項目では行っていない。型を直す todo は起票していない。
- `status` を `ready` にするのは indie の判断の後で、この項目では変えていない。

## 6. 関連ドキュメント

- [[specdojo:rulebook-authoring-standard]]・[[specdojo:recipe-authoring-standard]]・[[specdojo:sample-authoring-standard]]・[[specdojo:template-authoring-standard]]・[[specdojo:kata-guide]]: 判定の基準にした正本
- [[specdojo:bes-index-rulebook]]・[[specdojo:bps-rulebook]]・[[specdojo:cdfd-uc-rulebook]]・[[specdojo:dmd-index-rulebook]]・[[specdojo:dmd-rulebook]]・[[specdojo:cdsd-rulebook]]・[[specdojo:sf-index-rulebook]]・[[specdojo:uis-rulebook]]・[[specdojo:clis-rulebook]]: 読んだ型の rulebook（recipe・sample・template は各 rulebook の Frontmatter の宣言から引ける）
- [[specdojo:id-and-file-naming-standard]]・[[specdojo:document-metadata-standard]]: ID と Frontmatter の決まりの突き合わせに使った
