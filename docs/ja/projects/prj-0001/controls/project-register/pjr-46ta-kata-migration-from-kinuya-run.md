---
specdojo:
  id: prj-0001:pjr-46ta-kata-migration-from-kinuya-run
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
  registered_at: "2026-12-21T13:08:45Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T20:59:49Z"
  conclusion: 移行計画の recipe と template を作り、小さな移行と手入力の移行の書き方を型に足した。
  derived_from:
    - PJR-R2SE
---

# PJR-46TA 移行計画の recipe と template を作り、小さな移行の書き方を型に足す

## 1. 概要

mip-index に recipe と template が無い。紙の帳面からの手入力のような小さな移行で、DMD の欄の読み替えと検証計画を省く条件を足す（G-10・17・21・27）

## 2. 入力

- 番号ごとの観測は PJR-R2SE の対応結果にある。きぬやの会計の通しの文書を、型だけを手がかりに 5 回作り直して見つかった
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

## 3. 完了条件

対象は次のファイルだけとする。`mtp` の型は読むだけとし、変えない。

- `cli:docs/ja/specdojo/rulebooks/mip-index-rulebook.md`
- `cli:docs/ja/specdojo/rulebooks/dmd-index-rulebook.md`
- `cli:docs/ja/specdojo/rulebooks/dmd-rulebook.md`
- `cli:docs/ja/specdojo/recipes/dmd-recipe.md`
- `cli:docs/ja/specdojo/templates/dmd-template.md`
- `cli:docs/ja/specdojo/recipes/mip-index-recipe.md`
- `cli:docs/ja/specdojo/templates/mip-index-template.md`

直すこと:

- G-21（MIP）: `mip-index` の recipe と template を新しく作る。rulebook の宣言・カタログ・文書サイトのメニューなど、recipe・template を足すときに要る登録もそろえる（`dmd` と `mtp` の recipe と template を足した PJR-89BF・PJR-72KS の直し方に合わせる）。下流の `mtp`・`cop`・`otp` を作らない小さな移行の書き方も分かる。
- G-10・G-27（DMD）: 紙の帳面からの手入力のような小さな移行で、テーブル・増分基準・`run_id`・ジョブの欄をどう書くか、省いてよいかが分かる。検証計画を作らず、DMD の中の照合の手順で終えてよい条件が分かる。
- G-17（DMD の側）: 移行の手順と例外を DMD と `mip-index` のどちらに書くかが分かる。BPS を作らない。
- 直した番号ごとに、直した箇所と、直さないと決めたものの理由を対応結果に表で書く。番号の詳しい説明は PJR-R2SE の対応結果にある。
- 決まりを足すときは、小さな題材で実際に迷った場面に答える最小の文にする。同じ決まりを rulebook・recipe・template に重ねて書かず、rulebook を正とし、recipe は手順、template は記入欄にとどめる。必須・禁止・推奨の強さを、ほかの型と食い違わせない。
- この項目の範囲の外の型・標準は変えない。必要だと分かったら、文案を対応結果に書く。きぬやの会計の sample（`kinuya-accounting-*`）も変えず、直しが要る箇所があれば対応結果に書く。
- 変えた型の `status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- 変えた文書の prettier・markdownlint・カタログの検査・関係する単体テストを流す。全件のテストと `docs:build` は親の検証で、採点は統合の後にオーケストレーターが行うので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業                                                                        | 担当               | 状態 | メモ                                                                 |
| --- | --------------------------------------------------------------------------- | ------------------ | ---- | -------------------------------------------------------------------- |
| 1   | 番号ごとの観測を PJR-R2SE で確かめ、決まりと置き場所を決める                | BA                 | done | 決めたことは対応結果の表                                             |
| 2   | `mip-index` の recipe と template を作り、rulebook の宣言と参照表にそろえる | BA                 | done | どちらも draft。メニューは宣言から組み立てられるため設定の変更は不要 |
| 3   | `mip-index`・`dmd-index`・`dmd` の rulebook に決まりを足す                  | BA                 | done | -                                                                    |
| 4   | `dmd` の recipe と template を合わせる                                      | BA                 | done | 問い・手順・記入欄だけ                                               |
| 5   | 整形・lint・カタログの検査・関係する単体テストを流す                        | BA                 | done | 全件のテストと `docs:build` は親の検証                               |
| 6   | 統合の後に、変わった 7 文書を grade する                                    | オーケストレーター | open | executor は採点を起動できないため残す                                |

## 5. 対応結果

### 5.1. 番号ごとの直し

決まりは rulebook に置き、recipe は問いと手順、template は記入欄の案内にした。

| 番号 | 決めたこと                                                                                                                                                                                                         | 直した箇所                                                                                                                                                                                        |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| G-21 | `mip-index` の recipe と template を作った。9 章は省かず、`dmd-index`・`mtp`・`cop`・`otp` は条件を満たせば作らなくてよい。作らない ID と理由、代わりに書く場所を示す                                              | 新規の MIP recipe・template、MIP rulebook の `recipe`・`template` の欄と「下流の成果物を作らない移行」（新しい節）、`dmd-index` rulebook「位置づけ」、参照表 `deliverables-reference.md` の型の列 |
| G-10 | 手入力の移行でも章と列は省かず、テーブル・増分基準・`run_id`・ジョブなどの欄を読み替える。`dmd-index` を作らなければ共通方針も `dmd-<term>` に書く。用語集がまだ無ければキーを先に決め、用語集を作るときに登録する | DMD rulebook「手入力の移行での欄の書き方」（新しい節）・「全体方針」・「ファイル命名・ID規則」、DMD recipe の「ログ/再実行性」と良い例、DMD template の案内                                       |
| G-27 | 全件を人が照合できる、停止許容時間の中で入れ直せる、試さないと分からないことを本番の前の手順で確かめられる、のすべてに合えば検証計画を作らない。照合の時点・人・戻る手順・証跡は DMD に書く                        | DMD rulebook「検証計画を作らない条件」（新しい節）・「関連ドキュメント」、DMD recipe の「全体の作成手順」と「検証方法」、DMD template の「検証方法」と「関連ドキュメント」                        |
| G-17 | データの入れ方と途中の例外の直し方は `dmd-<term>`、着手・切替の判断と延期・ロールバック・代替手順は `mip-index` に書く。BPS は作らない。DMD の手順ごとに、始める条件と進めないときの扱いを書く                     | DMD rulebook「位置づけ」「移行手順」（正本）、MIP rulebook「位置づけ」（参照）、DMD recipe・template の「移行手順」                                                                               |

作った 2 件の大きさ（`wc -c`）は、recipe 10,688 バイト、template 4,929 バイト。`dmd` の 13,785・4,382 バイトと同程度である。

### 5.2. 直さないと決めたもの

| 対象                                               | 理由                                                                                                             |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 文書サイトのメニューの設定                         | rulebook の宣言から組み立てられ、`mip-index` はすでに並びにある                                                  |
| `dmd-index` の recipe・template の欄               | 要否の判断は別の項目で扱うと rulebook に書いてあり、この項目の直すことに無い                                     |
| 小さな移行の件数の上限                             | 件数で切ると理由の無い線になる。人が全件を照合できるか、入れ直せるかで判断する                                   |
| 紙の帳面であることを、検証計画を省く条件にすること | 転記した表をまとめて取り込み、店を止めて切り替える `mip-index-sample` のように、紙でもリハーサルが要る移行がある |
| `mtp` の型                                         | 完了条件のとおり読むだけにした。作る場合の決まりだけを定めており、今回の条件と食い違わない                       |

### 5.3. 範囲の外で見つけたこと

変えていない。文案は次のとおり。

- `kinuya-accounting-dmd-opening-balance-sample`「関連ドキュメント」: `dmd-index` を「未作成。作成したら照らす」としている。今回の決まりに合わせ、「`dmd-index`: 作らない。対象別の設計が本書 1 つで足り、共通方針も本書に書くため」とする。
- `kinuya-accounting-mip-index-sample`「移行後ハイパーケア方針」: 作らない文書に `dmd-index` が無い。「`dmd-index` は作らない。データ移行設計が 1 つで足りるため」を足す。
- `dct-migration-planning-template`: 規模が medium のとき `mip-index` だけを作り、large の `dmd-index` にも `dmd-<term>` の宣言が無い。小さな移行で `dmd-<term>` を 1 つ使うときは、カタログへ手で足すことになる。medium に `dmd-<term>` の見本の行を足すかを決める。

きぬやの会計の移行は、検証計画を作らない 3 つの条件（全 10 科目と残高の全件照合、停止なしの入れ直し、上書きの事前の確かめ）に合う。

### 5.4. 検証結果

- 変えた型の 7 文書と本個票を prettier で整形し、markdownlint で指摘が無いことを確かめた。参照表は、型の列の検査（`npm run check:kata-column`）で最新と確かめた。
- カタログの検査（`npx specdojo catalog validate --project prj-0001`）にエラーは無い。
- 関係する単体テスト 5 ファイル（`sidebar-kata`・`deliverables-reference-kata`・`kata`・`kata-maturity`・`plans`）の 165 件が通った。全件のテスト・lint・`docs:build` は親の検証の結果を正とする。

### 5.5. CHANGELOG に書く事項

- 区分: Added。文案: 「移行計画（`mip-index`）の recipe と template を追加した。」
- 区分: Changed。文案: 「移行計画とデータ移行設計の型に、小さな移行の書き方を足した。下流の文書を作らなくてよい条件、手入力の移行での欄の読み替え、検証計画を作らずデータ移行設計の照合で終えてよい条件、移行の手順と例外の書き分けを定めた。」

### 5.6. 申し送り

1. 統合の後に、変わった 7 文書（rulebook 3・recipe 2・template 2）を grade する。
2. 範囲の外で見つけた 3 件を、上の文案で直すかを決める。

## 6. 関連ドキュメント

- [[prj-0001:pjr-r2se-kinuya-accounting-run1]]: 番号ごとの観測
- [[prj-0001:pjr-bs04-kata-business-specs-from-kinuya-run]]: G-17 の BPS の側
- [[prj-0001:pjr-89bf-dmd-recipe-template]]、[[prj-0001:pjr-72ks-mtp-recipe-template]]: recipe・template を足した前例
