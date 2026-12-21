---
specdojo:
  id: prj-0001:pjr-33r7-kata-cdfd-from-kinuya-run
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
  registered_at: "2026-12-21T13:03:57Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T15:04:47Z"
  conclusion: CDFD の型を、通しの sample で迷った 11 点に答えるように直した。
  derived_from:
    - PJR-R2SE
---

# PJR-33R7 CDFD の型を、通しの sample で迷った点に答えるように直す

## 1. 概要

全体概要と詳細の選び方、一度きりの作業を外すこと、番号と凡例の決まり、0 件で終わる経路の描き方を足す（G-04・05・11・12・13・16・18・19・20・24・26）

## 2. 入力

- 番号ごとの観測は PJR-R2SE の対応結果にある。きぬやの会計の通しの文書を、型だけを手がかりに 5 回作り直して見つかった
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

## 3. 完了条件

対象は次のファイルだけとする。

- `cli:docs/ja/specdojo/rulebooks/cdfd-d2-rulebook.md`
- `cli:docs/ja/specdojo/rulebooks/cdfd-d2-sequence-rulebook.md`
- `cli:docs/ja/specdojo/rulebooks/cdfd-mermaid-rulebook.md`
- `cli:docs/ja/specdojo/rulebooks/cdfd-mermaid-sequence-rulebook.md`
- `cli:docs/ja/specdojo/rulebooks/cdfd-overview-rulebook.md`
- `cli:docs/ja/specdojo/rulebooks/cdfd-rulebook.md`
- `cli:docs/ja/specdojo/rulebooks/cdfd-uc-rulebook.md`
- `cli:docs/ja/specdojo/recipes/cdfd-overview-recipe.md`
- `cli:docs/ja/specdojo/recipes/cdfd-recipe.md`
- `cli:docs/ja/specdojo/recipes/cdfd-uc-recipe.md`
- `cli:docs/ja/specdojo/templates/cdfd-overview-template.md`
- `cli:docs/ja/specdojo/templates/cdfd-template.md`
- `cli:docs/ja/specdojo/templates/cdfd-uc-template.md`

直すこと:

- G-04・G-18: 全体概要・グループ別・ユースケース別のどれを作るかを、rulebook を読み比べなくても選べる。グループが一つだけの小さなプロダクトで、全体概要と詳細を分ける基準と、役割の分け方が分かる。
- G-16: くり返す業務だけを対象とし、移行・初期設定のような一度きりの作業は `mip-index`・`dmd-<term>` に任せると分かる。独立領域の条件を移行が満たしても、領域にしない。
- G-05: 状態遷移の正本（STSD）がまだ無いときの書き方が分かる。
- G-11・G-12・G-24: 日付の到来のような起こした側の無い起点、条件で分かれた経路が合流した後の番号、必須のプロセスが 0 件で正常に終わる経路の描き方が分かる。D2 と Mermaid の両方で食い違わない。
- G-13・G-19: 領域を足したり外したりして番号が連続しないときの、見出し・代表ノードの範囲の書き方と、欠番の扱いが分かる。
- G-20・G-26: 凡例の表の標準の列を決める。詳細の CDFD が一つのときに凡例の章を置くかについて、recipe と rulebook の食い違いを無くす。
- 直した番号ごとに、直した箇所と、直さないと決めたものの理由を対応結果に表で書く。番号の詳しい説明は PJR-R2SE の対応結果にある。
- 決まりを足すときは、小さな題材で実際に迷った場面に答える最小の文にする。同じ決まりを rulebook・recipe・template に重ねて書かず、rulebook を正とし、recipe は手順、template は記入欄にとどめる。必須・禁止・推奨の強さを、ほかの型と食い違わせない。
- この項目の範囲の外の型・標準は変えない。必要だと分かったら、文案を対応結果に書く。きぬやの会計の sample（`kinuya-accounting-*`）も変えず、直しが要る箇所があれば対応結果に書く。
- 変えた型の `status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- 変えた文書の prettier・markdownlint・カタログの検査・関係する単体テストを流す。全件のテストと `docs:build` は親の検証で、採点は統合の後にオーケストレーターが行うので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業                                                                           | 担当               | 状態 | メモ                                                            |
| --- | ------------------------------------------------------------------------------ | ------------------ | ---- | --------------------------------------------------------------- |
| 1   | 番号ごとの観測を PJR-R2SE ときぬやの会計の CDFD 2 文書で確かめ、決まりを決める | BA                 | done | 決めたことは対応結果の表                                        |
| 2   | rulebook 7 本を直す                                                            | BA                 | done | 全体概要・グループ別・ユースケース別と、D2・Mermaid の記法 4 本 |
| 3   | recipe 2 本・template 2 本を合わせる                                           | BA                 | done | ユースケース別の recipe・template は直しが要らない              |
| 4   | 整形・lint・カタログの検査・関係する単体テストを流す                           | BA                 | done | 全件のテストと `docs:build` は親の検証                          |
| 5   | 統合の後に、変わった型を grade する                                            | オーケストレーター | open | executor は採点を起動できないため残す                           |

## 5. 対応結果

### 5.1. 番号ごとの直し

11 件すべてを直した。決まりは rulebook に置き、recipe は問いと手順、template は記入欄の案内だけにした。

| 番号 | 決めたこと                                                                                                                                                                                                     | 直した箇所                                                                                                                             |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| G-04 | 決めたいことから、作る CDFD を 1 つの表で選ぶ。全体概要は必ず作り、まだ無ければ全体概要から作る                                                                                                                | 全体概要 rulebook「位置づけと用語定義」。グループ別・ユースケース別 rulebook は参照だけ。全体概要 recipe の作成手順 1                  |
| G-18 | グループが一つでも全体概要を作る。領域内の順序・条件付きのプロセス・主要例外のどれかを決める必要があればグループ別も作り、無ければ一覧に「作らない」と理由を書く。全体概要は外との境界、グループ別は内部を扱う | 同上、「詳細 CDFD 一覧」、全体概要 recipe の仕上げチェック、全体概要 template の 6 章                                                  |
| G-16 | 対象はくり返す業務だけ。一度しか行わない作業は `mip-index`・`dmd-<term>` に任せ、独立領域の条件を満たしても領域にしない                                                                                        | 全体概要 rulebook「適用範囲」「プロセス領域」、グループ別 rulebook「目的と適用範囲」、全体概要 recipe・template の適用範囲             |
| G-05 | STSD が未作成でも表を残し、作る予定の ID をインラインコードで書く。状態名と条件は補わない。状態の区分が無いとプロセスの始め・終わりを判定できない場合だけ、未決事項に置く                                      | グループ別 rulebook「状態遷移の参照」、全体概要 rulebook「適用範囲」、ユースケース別 rulebook「完成判定」、グループ別 recipe・template |
| G-11 | 起こした側が無いイベントは、起動するプロセスから自分自身への起点のイベントの線にする（D2 は `event_flow`、Mermaid は `--)`）。架空の外部主体や暦の縦の線は作らない                                             | D2 シーケンス図 rulebook「縦の線と出来事」、Mermaid シーケンス図 rulebook「受け渡しの矢印」、グループ別 recipe                         |
| G-12 | 合流後は、合流前の最も大きい番号の次から振り、経路ごとに描き直さない。注記に共通・経路ごと・合流後の範囲を書く                                                                                                 | D2 シーケンス図 rulebook「受け渡しの矢印」。Mermaid は同じ節を参照                                                                     |
| G-24 | 必須のプロセスが 0 件で終わる経路も、条件で分かれた経路の一つとする。残す・渡すものがあればその線を最後にし、無ければ線を足さない。注記に通る番号と正常に終わることを書く。完了条件にも 0 件のときの完了を書く | 同上、グループ別 rulebook「プロセス領域」「概念データフロー」「完成判定」、グループ別 recipe・template                                 |
| G-13 | 範囲は、連続を「〜」、途切れを「、」で書く（`P-01〜P-02、P-04〜P-05`）。見出し・代表ノード・一覧・詳細 CDFD でそろえる                                                                                         | 全体概要 rulebook「ファイル命名・ID規則」「完成判定」。D2・Mermaid の代表ノードのラベルは参照                                          |
| G-19 | 領域を足すときは使ったことのない番号、外したときは欠番のまま。振り直しも再利用もせず、範囲に含めない                                                                                                           | 同上、全体概要 recipe の「プロセス領域」                                                                                               |
| G-20 | 列は「概念」「形状・線」「class と色」「使う図」「絵文字例」。「使う図」は任意で、省くときは一部の図だけで使う行に図の種類を書き添える。行と見本は、プロダクトのどれかの図で使うものだけにする                 | 全体概要 rulebook「凡例（本プロダクト共通）」、D2・Mermaid rulebook「凡例と可読性」、全体概要 recipe・template                         |
| G-26 | rulebook を優先する。D2 を採用するか色・絵文字を決めるなら、詳細 CDFD の数によらず凡例の章を置く。省けるのは Mermaid の既定凡例だけで描く場合                                                                  | 全体概要 rulebook「本文要件」（任意から条件付きへ）「凡例（本プロダクト共通）」、全体概要 recipe・template                             |

### 5.2. 直さないと決めたもの

| 対象                                               | 理由                                                                                                                    |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| ユースケース別の recipe・template                  | 型の選び方は rulebook の参照で足りる。手順の番号を使わず、開始の出来事を縦の線にするため、G-11・G-12・G-24 は当たらない |
| 「使う図」の列を必須にすること                     | 今の `cdfd-overview-sample` は列を持たず、行の中に図の種類を書いている。必須にすると範囲外の sample と食い違う          |
| D2 rulebook の「共通凡例がなければ既定凡例に従う」 | 全体概要の凡例がまだ無いときの控えとして残した。新しく作る D2 の全体概要では、凡例の章が要る                            |
| BPS・DMD・MIP 側の、移行の分担の説明（G-17・G-21） | この項目の範囲外                                                                                                        |

### 5.3. 範囲の外で見つけたこと

- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-overview.md` は、途切れる範囲を「`P-03〜P-04・P-09〜P-10`」のように「・」で区切っている。次に直すときに「`P-03〜P-04、P-09〜P-10`」とする。意味は変わらないため急がない。
- きぬやの会計の全体概要と橋渡しの sample は、範囲の書き方・凡例の表の列・STSD の仮置き・0 件の終わり方を読み比べ、直しが要る箇所は見つからなかった。

### 5.4. 検証結果

- 変えた 11 文書を prettier で整形し、markdownlint で指摘が無いことを確かめた。
- G-11 の自分自身への線は、小さな図を D2 と Mermaid の lint にかけて、書き方が通ることを確かめた。描画は `docs:build` で確かめる対象に入らない（rulebook の例はインラインコードのため）。
- カタログの検査（`npx specdojo catalog validate --project prj-0001`）を流した。
- 単体テスト 3 ファイル（`package-paths`・`plans`・`plan`）の 154 件が通った。全件のテストと lint は親の検証の結果を正とする。

### 5.5. CHANGELOG に書く事項

区分: Changed。文案: 「CDFD の型に、小さなプロダクトで迷いやすい点の決まりを足した。作る CDFD の選び方、一度きりの作業を対象外とすること、欠番のある領域 ID の範囲、起こした側の無いイベント、経路の合流後の番号、0 件で正常に終わる経路、STSD が未作成のときの書き方、凡例の表の列を定めた。凡例の章は、詳細 CDFD の数ではなく、D2 を採用するか色・絵文字を決めるかで要否を決める。」

### 5.6. 申し送り

1. 統合の後に、変わった 11 文書を grade する。
2. G-11 の自分自身への線が、文書サイトで読みやすく描けるかは見ていない。最初に使う図で確かめる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-r2se-kinuya-accounting-run1]]: 番号ごとの観測
- [[specdojo:cdfd-overview-rulebook]]・[[specdojo:cdfd-rulebook]]・[[specdojo:cdfd-uc-rulebook]]: 直した主な型
- [[specdojo:cdfd-d2-sequence-rulebook]]・[[specdojo:cdfd-mermaid-sequence-rulebook]]: 番号と起点のイベントの描き方
