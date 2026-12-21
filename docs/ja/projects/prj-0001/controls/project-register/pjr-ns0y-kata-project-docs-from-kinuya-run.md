---
specdojo:
  id: prj-0001:pjr-ns0y-kata-project-docs-from-kinuya-run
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
  registered_at: "2026-12-21T13:12:01Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T15:43:41Z"
  conclusion: prj の型と ID・ファイル命名の標準を、通しの sample で迷った 3 点に答えるように直した。
  derived_from:
    - PJR-R2SE
---

# PJR-NS0Y prj の型と命名の標準を、通しの sample で迷った点に答えるように直す

## 1. 概要

判定の時期が違う受入条件の分け方、途中の変更の記録の置き場、通しの文書の ID の付け方を足す（G-09・15・25）

## 2. 入力

- 番号ごとの観測は PJR-R2SE の対応結果にある。きぬやの会計の通しの文書を、型だけを手がかりに 5 回作り直して見つかった
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

## 3. 完了条件

対象は次のファイルだけとする。

- `cli:docs/ja/specdojo/rulebooks/prj-overview-rulebook.md`
- `cli:docs/ja/specdojo/rulebooks/prj-scope-rulebook.md`
- `cli:docs/ja/specdojo/rulebooks/prj-success-criteria-and-acceptance-criteria-rulebook.md`
- `cli:docs/ja/specdojo/recipes/prj-overview-recipe.md`
- `cli:docs/ja/specdojo/recipes/prj-scope-recipe.md`
- `cli:docs/ja/specdojo/recipes/prj-success-criteria-and-acceptance-criteria-recipe.md`
- `cli:docs/ja/specdojo/templates/prj-overview-template.md`
- `cli:docs/ja/specdojo/templates/prj-scope-template.md`
- `cli:docs/ja/specdojo/templates/prj-success-criteria-and-acceptance-criteria-template.md`
- `cli:docs/ja/specdojo/standards/id-and-file-naming-standard.md`

直すこと:

- G-25（成功基準と受入条件）: 判定できる時期が違うものは条件の ID を分け、初期受入に要る範囲を示すと分かる。
- G-15（概要・スコープ）: 途中の変更（スコープの追加など）の記録をどこに残すかが分かる。
- G-09（ID）: 一つの題材で通しの文書を作るときの ID とファイル名の付け方（同じ型の文書が複数あるときの対象の語、authority の選び方）が分かる。今の決まりと食い違う型があれば、直さずに対応結果に挙げる。
- 直した番号ごとに、直した箇所と、直さないと決めたものの理由を対応結果に表で書く。番号の詳しい説明は PJR-R2SE の対応結果にある。
- 決まりを足すときは、小さな題材で実際に迷った場面に答える最小の文にする。同じ決まりを rulebook・recipe・template に重ねて書かず、rulebook を正とし、recipe は手順、template は記入欄にとどめる。必須・禁止・推奨の強さを、ほかの型と食い違わせない。
- この項目の範囲の外の型・標準は変えない。必要だと分かったら、文案を対応結果に書く。きぬやの会計の sample（`kinuya-accounting-*`）も変えず、直しが要る箇所があれば対応結果に書く。
- 変えた型の `status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- 変えた文書の prettier・markdownlint・カタログの検査・関係する単体テストを流す。全件のテストと `docs:build` は親の検証で、採点は統合の後にオーケストレーターが行うので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業                                       | 担当 | 状態 | メモ                                                        |
| --- | ------------------------------------------ | ---- | ---- | ----------------------------------------------------------- |
| 1   | G-25: 判定時期が違う受入条件の分け方を足す | BA   | done | 成功基準と受入条件の rulebook・recipe・template             |
| 2   | G-15: 途中の変更の記録の置き場を足す       | BA   | done | スコープの rulebook・recipe・template、概要の rulebook など |
| 3   | G-09: 通しの文書の ID の付け方を足す       | BA   | done | ID・ファイル命名標準。食い違う型は対応結果に挙げた          |
| 4   | 統合の後に、変えた型と標準を grade する    | PM   | open | 統合の後にオーケストレーターが行うため、executor は流せない |

## 5. 対応結果

### 5.1. 番号ごとの直し

パスは `cli:docs/ja/specdojo/` からの相対で示す。

| 番号 | 決めたこと                                                                                                                                                                                                    | 直した箇所                                                                                                                                                                                                                                                                                   |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| G-25 | 一つの条件は合否を一度に判定できる範囲にし、時期が違えば条件 ID を分ける。初期受入の後に判定するものは、成果物や移行の完了なら受入条件に残し、利用や業務の成果なら成功基準に移す                              | `rulebooks/prj-success-criteria-and-acceptance-criteria-rulebook.md` の「全体方針」「本文要件」「受入条件」、同じ系統の recipe の「受入条件」「仕上げチェック」、template の「判定対象と適用範囲」「判定手順と証跡」                                                                         |
| G-15 | 変更は 1 件ごとに ID を付けて記録先に残す。登録簿を使う場合は `change-request` の項目、使わない場合は決めた一か所とする。概要・スコープの本文は変更後の内容だけにし、スコープの記録先の行から変更の ID で辿る | `rulebooks/prj-scope-rulebook.md` の「スコープ変更方針」、`recipes/prj-scope-recipe.md` の「スコープ変更方針」、`templates/prj-scope-template.md` の記録先の行、`rulebooks/prj-overview-rulebook.md` の「メタ情報の確認と改訂の追従」、`recipes/prj-overview-recipe.md` の「仕上げチェック」 |
| G-09 | namespace は置き場で選ぶ。同じ型が複数あるときの対象の語は、判断・流れ・出来事・データの違いを表す。通しの sample は `<題材>-<成果物の local-id>-sample` とする                                               | `standards/id-and-file-naming-standard.md` の「一つの題材で通しの文書を作るときのID」（新設）                                                                                                                                                                                                |

### 5.2. 直さないと決めたもの

| 対象                                   | 理由                                                                                       |
| -------------------------------------- | ------------------------------------------------------------------------------------------ |
| `templates/prj-overview-template.md`   | 変更の記録は概要に置かないと決めたため、足す記入欄が無い                                   |
| 受入条件の表への「判定時期」の列の追加 | 判定時期は「判定手順と証跡」が条件ごとに示す。列を足すと二重になり、既存の文書の直しも要る |
| スコープに変更の一覧の章を足すこと     | 記録の正本が二つになる。登録簿の `change-request` か、決めた一か所を正とした               |
| 概要・スコープ・成功基準の ID の規則   | 一つのプロジェクトに一つの文書で対象の語が要らず、今の規則が置き場で選ぶ決まりと合っている |

### 5.3. 今の決まりと食い違う型（直していない）

| 型・文書                                 | 食い違い                                                                                                                              | 文案                                                                                                                                                                                                                    |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `rulebooks/bac-rulebook.md`              | 新規 ID に `<project-id>:bac-<subject>` を勧めるが、置き場は `docs/ja/product/050-business-acceptance-criteria/` で、標準では付けない | 「文書 ID は、プロダクト文書では `bac-<subject>`、プロジェクト文書では `<project-id>:bac-<subject>` とする。選び方は ID・ファイル命名標準に従う。既存文書は宣言された ID を使い、ファイル名から別の ID を推測しない。」 |
| `standards/sample-authoring-standard.md` | ファイル名を `<prefix>-sample` の形だけとしており、通しの sample の形が無い                                                           | 「通しの sample のファイル名は、ID・ファイル命名標準の『一つの題材で通しの文書を作るときのID』に従う。」                                                                                                                |
| `samples/prj-scope-sample.md`            | 記録先に、非推奨になった単独の変更要求ログを挙げている（変更入口と、表の後の参照の文も同じ）                                          | 「記録先: 登録簿の変更要求（`change-request`）の項目へ、判断理由と影響範囲を残す」                                                                                                                                      |

BR・BPS・BES・CDFD・DMD・MIP の rulebook は、新しい決まりと食い違わない。きぬやの会計の sample（prj の 3 文書の本文と、全 17 文書の ID）も新しい決まりに合っており、直しは要らない。

### 5.4. 検証結果

- 変えた 9 文書と本個票の prettier・markdownlint は、指摘が無い。
- `npx specdojo catalog validate --project prj-0001` は全カタログが OK だった。警告は、`based_on` を確かめる文書が見つからないものと、きぬやの会計の sample を宣言する rulebook が無いもので、今回変えた文書を指すものは無い。
- cli の `npm run check:kata-column` は通った。
- 単体テスト・`test:docs`・lint・schema は親の検証に含まれるため executor では流さず、親の結果を正とする。`docs:build` も親の検証に任せる。

### 5.5. CHANGELOG に書く事項

- 区分: Changed。成功基準と受入条件の型に、判定できる時期が違う受入条件は ID を分け、初期受入に含めない条件を示す決まりを足した。
- 区分: Changed。プロジェクト概要・スコープの型に、途中の変更の記録の置き場（登録簿の `change-request` の項目、または決めた一か所）を足した。
- 区分: Changed。ID・ファイル命名標準に、一つの題材で通しの文書を作るときの namespace・対象の語・sample の名前の決め方を足した。

### 5.6. 申し送り

1. 統合の後に、変えた 9 文書を grade する。
2. 「今の決まりと食い違う型」の 3 件は、範囲の外のため別の todo で直す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-r2se-kinuya-accounting-run1]]: 番号ごとの観測の出どころ
- [[specdojo:prj-success-criteria-and-acceptance-criteria-rulebook]]・[[specdojo:prj-scope-rulebook]]・[[specdojo:prj-overview-rulebook]]・[[specdojo:id-and-file-naming-standard]]: 直した決まりの正本
- [[specdojo:bac-rulebook]]・[[specdojo:sample-authoring-standard]]・[[specdojo:prj-scope-sample]]: 食い違いを挙げた文書
