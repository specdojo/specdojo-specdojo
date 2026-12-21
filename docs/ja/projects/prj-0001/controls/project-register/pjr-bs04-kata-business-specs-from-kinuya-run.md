---
specdojo:
  id: prj-0001:pjr-bs04-kata-business-specs-from-kinuya-run
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-12-21T13:06:21Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T15:05:27Z"
  conclusion: BR・BPS・BES の型を、通しの sample で迷った 5 点に答えるように直した。BAC は直す点が無かった。
  derived_from:
    - PJR-R2SE
---

# PJR-BS04 BR・BPS・BES・BAC の型を、通しの sample で迷った点に答えるように直す

## 1. 概要

判定例から入力の範囲を逆にたどる確かめ、次の周期が無い境目の問い、BPS で覆う範囲、未作成の文書の参照の置き方を足す（G-07・14・17・22・23）

## 2. 入力

- 番号ごとの観測は PJR-R2SE の対応結果にある。きぬやの会計の通しの文書を、型だけを手がかりに 5 回作り直して見つかった
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

## 3. 完了条件

対象は次のファイルだけとする。

- `cli:docs/ja/specdojo/rulebooks/br-rulebook.md`
- `cli:docs/ja/specdojo/rulebooks/bps-rulebook.md`
- `cli:docs/ja/specdojo/rulebooks/bes-rulebook.md`
- `cli:docs/ja/specdojo/rulebooks/bes-index-rulebook.md`
- `cli:docs/ja/specdojo/rulebooks/bac-rulebook.md`
- `cli:docs/ja/specdojo/recipes/br-recipe.md`
- `cli:docs/ja/specdojo/recipes/bps-recipe.md`
- `cli:docs/ja/specdojo/recipes/bes-recipe.md`
- `cli:docs/ja/specdojo/recipes/bac-recipe.md`
- `cli:docs/ja/specdojo/templates/br-template.md`
- `cli:docs/ja/specdojo/templates/bps-template.md`
- `cli:docs/ja/specdojo/templates/bes-template.md`
- `cli:docs/ja/specdojo/templates/bac-template.md`

直すこと:

- G-22（BR）: 判定例ごとに、入力の表の範囲だけから期待値を導けるかを逆にたどる確かめが、recipe の手順にある。
- G-23（BR・BPS）: 直しを次の周期へ送る業務で、次の周期が使えない境目（年度末など）を確かめる問いがある。
- G-14（BPS）: 一つの領域のプロセスが別々の起点と成果を持つとき、すべてを BPS で覆うか、覆わないものをどう書くかが分かる。
- G-17（BPS の側）: 移行のような一度きりの作業では BPS を作らず、移行計画とデータ移行設計に任せると分かる。
- G-07（BPS・BES）: イベント一覧・データモデル・状態定義がまだ無いときの、参照の置き方と、後でそろえるときの順番が分かる。
- 直した番号ごとに、直した箇所と、直さないと決めたものの理由を対応結果に表で書く。番号の詳しい説明は PJR-R2SE の対応結果にある。
- 決まりを足すときは、小さな題材で実際に迷った場面に答える最小の文にする。同じ決まりを rulebook・recipe・template に重ねて書かず、rulebook を正とし、recipe は手順、template は記入欄にとどめる。必須・禁止・推奨の強さを、ほかの型と食い違わせない。
- この項目の範囲の外の型・標準は変えない。必要だと分かったら、文案を対応結果に書く。きぬやの会計の sample（`kinuya-accounting-*`）も変えず、直しが要る箇所があれば対応結果に書く。
- 変えた型の `status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- 変えた文書の prettier・markdownlint・カタログの検査・関係する単体テストを流す。全件のテストと `docs:build` は親の検証で、採点は統合の後にオーケストレーターが行うので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業                                                 | 担当               | 状態 | メモ                                    |
| --- | ---------------------------------------------------- | ------------------ | ---- | --------------------------------------- |
| 1   | 番号ごとの観測を PJR-R2SE で確かめ、決まりを決める   | BA                 | done | 決めたことは対応結果の表                |
| 2   | rulebook 4 本を直す                                  | BA                 | done | BR・BPS・BES・BES の一覧                |
| 3   | recipe 3 本・template 1 本を合わせる                 | BA                 | done | BR・BPS・BES の recipe、BPS の template |
| 4   | 整形・lint・カタログの検査・関係する単体テストを流す | BA                 | done | 全件のテストと `docs:build` は親の検証  |
| 5   | 統合の後に、変わった 8 文書を grade する             | オーケストレーター | open | executor は採点を起動できないため残す   |

## 5. 対応結果

### 5.1. 番号ごとの直し

5 件すべてを直した。決まりは rulebook に置き、recipe は問いと手順、template は記入欄の案内だけにした。

| 番号 | 決めたこと                                                                                                                                                                                                                | 直した箇所                                                                                                                                                        |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| G-22 | どの判定例の期待結果も、入力の表に書いた範囲（期間・版・状態など）だけから導けること。判定例を一つずつ期待結果から逆にたどって確かめる                                                                                    | BR rulebook「入力」の判断基準、BR recipe「深掘り手順」の 3                                                                                                        |
| G-23 | 直しを次の周期へ送るなら、年度末のように次の周期が使えない境目での扱いも決める                                                                                                                                            | BR rulebook「例外 / 異常系」、BPS rulebook「例外・代替経路」。問いは BR recipe「各章の書き方」と BPS recipe「例外・代替経路」                                     |
| G-14 | 領域のすべては覆わない。開始可否・担当の受け渡し・例外の処置のどれかが CDFD だけでは決まらない流れに作る。同じ領域で作らない流れは、受け渡しのある BPS の対象外にプロセス ID と理由を書き、成果を使うなら前提条件にも置く | BPS rulebook「全体方針」「導入文と概要」、BPS recipe「全体の作成手順」の 1、BPS template「概要」の対象外                                                          |
| G-17 | 扱うのはくり返す業務だけ。年に一度の業務は含む。一度しか行わない作業は `mip-index` と `dmd-<term>` に任せる                                                                                                               | BPS rulebook「全体方針」                                                                                                                                          |
| G-07 | 参照先が無くても作れる。作る予定の ID をインラインコードで置き、参照先が決める内容は補わない。そろえる順は、一覧、状態定義、データモデル、BES、BPS。一覧は BES からではなく上位文書の起点イベントから起こす               | BPS rulebook と BES rulebook の「参照先がまだ無いとき」（新しい節）、BES の一覧の rulebook「ファイル命名・ID規則」、BPS recipe と BES recipe の「全体の作成手順」 |

### 5.2. 直さないと決めたもの

| 対象                                            | 理由                                                                                                               |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| BAC の rulebook・recipe・template               | 5 件のどれも BAC の迷いではない。BAC は決定済みの業務仕様を条件に変えるため、境目の扱いは BR と BPS で決めれば渡る |
| BR の template                                  | 「入力」の適用条件と「例外 / 異常系」の欄にそのまま書ける。欄を足すと rulebook の再掲になる                        |
| BES の template                                 | 未作成の参照を ID のインラインコードで仮置きする案内が、すでにある                                                 |
| 移行の中での `mip-index` と `dmd-<term>` の分担 | PJR-46TA で決める。BPS には任せる先だけを書いた                                                                    |
| 作らない流れを、受け渡しの無い BPS にも書くこと | 同じ断りが領域の中の全 BPS に重なるため                                                                            |

### 5.3. 範囲の外で見つけたこと

G-29・G-30 は対象の型への指摘だが、この項目の直すことに無いため変えていない。文案は次のとおり。

- G-29（BR・BPS の recipe）: 「過去に出した結果を取り消す・打ち消すなら、元の内容をどの記録から得るか。後でマスタが変わっても、元の内容のままか」を、入力の問いに足す。
- G-30（BPS の rulebook「処理」）: 「BR を適用するステップの完了条件には BR の場合分けを書き写さず、『適用した規則が返す結果がそろった』のように書く」を足す。

きぬやの会計の BR・BPS・BES・BAC の sample は、対象外・未作成の参照・年度の境目の書き方を検索で確かめ、今回の決まりで新しく直しが要る箇所は見つからなかった。

### 5.4. 検証結果

- 変えた 8 文書を prettier で整形し、markdownlint で指摘が無いことを確かめた。本個票も同じ 2 つを通した。
- カタログの検査（`npx specdojo catalog validate --project prj-0001`）にエラーは無い。警告は、未作成の成果物と、rulebook が宣言していないきぬやの会計の sample についてのもので、今回変えた型は挙がっていない。
- 単体テスト 3 ファイル（`plans`・`plan`・`viewpoint-document-kinds-check`）の 121 件が通った。全件のテスト・lint・`docs:build` は親の検証の結果を正とする。

### 5.5. CHANGELOG に書く事項

区分: Changed。文案: 「BR・BPS・BES の型に、小さなプロダクトで迷いやすい点の決まりを足した。判定例から入力の範囲を逆にたどる確かめ、次の周期が使えない境目の扱い、BPS を作る流れの選び方、一度しか行わない作業を BPS の対象外とすること、参照先が未作成のときの書き方と後でそろえる順番を定めた。」

### 5.6. 申し送り

1. 統合の後に、変わった 8 文書を grade する。
2. G-29・G-30 を、上の文案で型の改善の todo に起こすかを決める。

## 6. 関連ドキュメント

- [[prj-0001:pjr-r2se-kinuya-accounting-run1]]: 番号ごとの観測
- [[prj-0001:pjr-46ta-kata-migration-from-kinuya-run]]: G-17 の移行の側
- [[prj-0001:pjr-33r7-kata-cdfd-from-kinuya-run]]: 一度しか行わない作業と未作成の参照の、CDFD の側の決まり
- [[specdojo:br-rulebook]]・[[specdojo:bps-rulebook]]・[[specdojo:bes-rulebook]]・[[specdojo:bes-index-rulebook]]: 直した主な型
