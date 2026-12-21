---
specdojo:
  id: prj-0001:pjr-ns0y-kata-project-docs-from-kinuya-run
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-12-21T13:12:01Z"
  due_on: "2026-12-26"
  block_reason: "executor rate limit reached; rate limit fallback: opus-executor -> sonnet-executor at 2026-12-21T14:34:31.091Z"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
