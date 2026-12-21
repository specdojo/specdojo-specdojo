---
specdojo:
  id: prj-0001:pjr-46ta-kata-migration-from-kinuya-run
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
  registered_at: "2026-12-21T13:08:45Z"
  due_on: "2026-12-26"
  block_reason: "executor rate limit reached; rate limit fallback: opus-executor -> sonnet-executor at 2026-12-21T14:33:05.156Z"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
