---
specdojo:
  id: prj-0001:pjr-nfg6-kata-follow-up-from-grade-1222
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-12-21T15:26:53Z"
  due_on: "2026-12-26"
  block_reason: "executor rate limit reached; rate limit fallback: opus-executor -> sonnet-executor at 2026-12-21T15:42:36.629Z"
---

# PJR-NFG6 採点と通しの作業で残った型の食い違いをまとめて直す

## 1. 概要

CDFD・BPS・BR・BAC・sample の標準・カタログの template に残った重複と食い違いを直す

## 2. 入力

- PJR-BS04・PJR-NS0Y・PJR-R2SE の申し送りと、12/21〜12/22 の採点の重い指摘をまとめたもの
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

## 3. 完了条件

対象は次のファイルだけとする。

- `cli:docs/ja/specdojo/rulebooks/cdfd-d2-sequence-rulebook.md`
- `cli:docs/ja/specdojo/rulebooks/cdfd-uc-rulebook.md`
- `cli:docs/ja/specdojo/samples/cdfd-uc-sample.md`
- `cli:docs/ja/specdojo/rulebooks/bps-rulebook.md`
- `cli:docs/ja/specdojo/recipes/bps-recipe.md`
- `cli:docs/ja/specdojo/recipes/br-recipe.md`
- `cli:docs/ja/specdojo/rulebooks/bac-rulebook.md`
- `cli:docs/ja/specdojo/standards/sample-authoring-standard.md`
- `cli:docs/ja/specdojo/samples/prj-scope-sample.md`
- `cli:docs/ja/specdojo/templates/dct-project-management-template.yaml`

直すこと:

- D2 シーケンス図とユースケース別 CDFD の rulebook: 同じ決まりを 3 か所以上で言い直している（採点の major）。決まりは記述ガイドの 1 か所に置き、完成判定と禁止事項は参照と固有の理由にする。決まりの中身は変えない。
- ユースケース別 CDFD: 文数の決まりと sample の食い違い、共用領域のデータストアの描き方の境界、「判断者」と「決定者」の呼び名を、rulebook と sample でそろえる。template の側を変える必要があれば文案を対応結果に書く。
- G-29（BR・BPS の recipe）: 過去に出した結果を取り消す・打ち消す業務で、元の内容をどの記録から得るか、後でマスタが変わっても元の内容のままかを、入力の問いに足す。
- G-30（BPS の rulebook「処理」）: BR を適用するステップの完了条件に BR の場合分けを書き写さず、「適用した規則が返す結果がそろった」のように書く決まりを足す。
- BAC の rulebook: 新規の ID の付け方を、ID・ファイル命名標準（置き場で namespace を選ぶ）に合わせる。
- sample の標準: 通しの sample の名前は、ID・ファイル命名標準の「一つの題材で通しの文書を作るときのID」に従うことを足す。prj-scope の sample: 記録先を、登録簿の変更要求（`change-request`）の項目に合わせる。
- プロジェクト管理のカタログの template: `pm-members` の概要と完了条件を、人の名簿だけを扱う `pm-members` の rulebook に合わせる（agent は `.specdojo/agent-members.yaml`）。
- 直した点ごとに、直した箇所を対応結果に表で書く。
- 決まりを足すときは最小の文にし、同じ決まりを rulebook・recipe・template に重ねない。ほかの型と必須・禁止・推奨の強さを食い違わせない。
- 範囲の外の文書は変えない。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。一時ファイルを残さない。
- 整形・lint・関係する単体テストを流す。全件のテストと `docs:build` は親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
