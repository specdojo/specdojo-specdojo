---
specdojo:
  id: prj-0001:pjr-9nrn-doc-trial-specdojo-itself
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  registered_at: "2026-12-21T22:54:21Z"
  derived_from:
    - PJR-5C60
  depends_on:
    - PJR-5C60
---

# PJR-9NRN SpecDojo 自身を題材に、型を変えずに一式を作って構造の不足を測る

## 1. 概要

既存の製品の文書を読ませずに型とシナリオだけで一式を作り、既存の文書と実装で突き合わせて、型の汎用性と構造の不足を実例で測る

## 2. 入力

- indie の依頼（2026-12-22）: 試す題材は、途中まで進めている SpecDojo そのものの文書化
- 前提: SpecDojo の製品の文書は型の改善と並行して書かれてきたため、白紙の比較対象にはなりにくい。代わりに、既存の文書を答え合わせの材料に使う。どちらが正しいかは実装で確かめる

## 3. 完了条件

- 題材は SpecDojo そのものとし、対象の範囲（業務・機能のまとまり）と、作る文書の組み合わせを、試行の前に決めて対応結果に書く。
- agent には、cli の `docs/ja/product/` の既存の製品の文書を読ませない。入力は、型（rulebook・recipe・template）と、試行のために書いたシナリオ（事実の台帳）だけとする。型は変えない。
- 作った一式を、既存の製品の文書と突き合わせ、食い違いごとに、どちらが正しいかを実装で確かめて分類する（作った側の誤り、既存の側の誤り、どちらも正しい書き方の違い）。
- 見つかった問題を、決定項目の 5 つの不足（入力・組み合わせ・文書の間の整合・採点の信頼性・合わせ込み）と、型の誤りとに分け、件数と例を書く。
- 既存の製品の文書は変えない。作った一式は、本番の製品の文書と混ざらない置き場に置く。
- 作った一式は、cli の feature ブランチ `feature/prj-0001/doc-trial-specdojo-itself` の `cli:docs/ja/trials/specdojo-itself/` に置く。cli の develop へは取り込まない。取り込むかは結果を見て indie が決める。
- 決定項目は PJR-5C60 とする。
- 時間がかかるため、範囲は 1 日の run で終わる大きさ（業務の 1〜2 のまとまり、文書 8〜12 件程度）に絞る。絞った理由を対応結果に書く。
- 作った文書に整形・lint を流す。全件のテストは親の検証が流す。報告の validations では、全件のテストを `not_applicable` とし、理由に「親の検証が流す」と書く（`not_run` は runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
