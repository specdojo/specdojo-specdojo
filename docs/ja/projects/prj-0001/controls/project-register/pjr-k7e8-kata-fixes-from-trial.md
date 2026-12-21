---
specdojo:
  id: prj-0001:pjr-k7e8-kata-fixes-from-trial
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-21T23:30:34Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-9NRN
---

# PJR-K7E8 試行で見つかった型の誤りを直す（STSD・CDFD・BES）

## 1. 概要

SpecDojo 自身の試行で見つかった型の誤り 4 件（STSD の遷移の繰り返し、全体概要の雛形の D2、BES の雛形の承認者、未決事項の表の列）を直す

## 2. 入力

- SpecDojo 自身を題材にした試行（PJR-9NRN、2026-12-22）の比較の結果から

## 3. 完了条件

- PJR-9NRN の比較の結果（`cli:docs/ja/trials/specdojo-itself/trial-comparison.md`、ブランチ `feature/prj-0001/doc-trial-specdojo-itself`）の「型の誤り」`R-01`〜`R-04` を、`cli:docs/ja/specdojo/` の型で直す。
  - `R-01`: どの状態からでもどの終わりへも移れる題材で、STSD の遷移が同じ行の繰り返しになる。`stsd-mermaid-rulebook` などに、共通の遷移をまとめて書ける最小の決まりを足すか、今の決まりで足りる理由を書く。
  - `R-02`: `cdfd-overview-template` が、選ばないうちに D2 の採用を宣言する。rulebook の既定（Mermaid）と食い違わないように雛形を直す。
  - `R-03`: BES の雛形が、`bes-rulebook` が他の文書に任せる承認者・決定者などの記入を求める。どちらかにそろえる。
  - `R-04`: 未決事項の表の列が、`cdfd-rulebook` と `cdfd-overview-rulebook` で逆を向く。そろえる。
- 決まりを足すときは最小の文にし、同じ決まりを rulebook・recipe・template に重ねない。ほかの型と食い違わないかを、同じ種類の型を読んで確かめる。
- 範囲の外の文書は変えない。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- 整形・lint を流す。全件のテストと `docs:build` は親の検証が流す。報告の validations では、全件のテストを `not_applicable` とし、理由に「親の検証が流す」と書く（`not_run` は runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
