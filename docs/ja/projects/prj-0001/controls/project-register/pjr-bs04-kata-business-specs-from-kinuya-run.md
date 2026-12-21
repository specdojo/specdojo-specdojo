---
specdojo:
  id: prj-0001:pjr-bs04-kata-business-specs-from-kinuya-run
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
  registered_at: "2026-12-21T13:06:21Z"
  due_on: "2026-12-26"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
