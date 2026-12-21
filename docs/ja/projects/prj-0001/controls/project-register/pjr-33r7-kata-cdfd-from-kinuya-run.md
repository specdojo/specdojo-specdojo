---
specdojo:
  id: prj-0001:pjr-33r7-kata-cdfd-from-kinuya-run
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
  registered_at: "2026-12-21T13:03:57Z"
  due_on: "2026-12-26"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
