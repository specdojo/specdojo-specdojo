---
specdojo:
  id: prj-0001:pjr-4ttg-kata-frontmatter-table-standard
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
  registered_at: "2026-12-12T15:00:35Z"
  derived_from:
    - PJR-5W18
  commit_type: docs
---

# PJR-4TTG rulebook-authoring-standard に、Frontmatter・禁止事項の表の形と章の名前を決める

## 1. 概要

推奨 Frontmatter 項目（型に固有の項目だけの表）・禁止事項（禁止事項・理由の表）・章の名前を標準に書き、手本として bac・bdd・cdfd-d2 の rulebook を書き換え、残りの対象の一覧を作る

## 2. 入力

- indie の判断（2026-12-12）: 型に固有の項目だけの表とし、共通の項目（id・type・status など）はドキュメントメタ情報標準と schema への参照にする
- 独立 YAML の型（bdd など）は、固有の必須キーを表に入れる今の形を残す
- 統合先は cli の feature/kata（0.17.0 のリリースと切り離すため）

## 3. 完了条件

- rulebook-authoring-standard に次を書く。推奨 Frontmatter 項目の章は名前を 1 つにし、表の列は「項目・値・必須・説明」とする。表に載せる行は `type` の値・`rulebook` の ID・その型で使う任意の項目と関係だけとし、共通の項目は表の前の 1 文でドキュメントメタ情報標準と schema を参照する。記法の型は表を置かず主の rulebook に従うと 1 文で書く。独立 YAML の型は固有の必須キーを表に含める。禁止事項の章は表にし、列は「禁止事項・理由」とする。位置づけと本文の要件の章の名前は「位置づけ」「位置づけと用語定義」「本文要件」以外を使わない。
- 手本として bac-rulebook（Markdown の型）・bdd-rulebook（独立 YAML の型）・cdfd-d2-rulebook（記法の型）の 3 件を新しい形に書き換える。ほかの rulebook は変えない。
- 書き換えでは中身を変えない。値・関係・禁止の内容は既存の記述から移すだけとし、既存の記述と schema が食い違っていれば直さずに個票の対応結果に記録する。
- 残りの書き換えの対象の一覧（直しの種類ごとのファイル名と件数）を個票の対応結果に書く。移行方針だけの廃止の型（cld・cstd・dec・ntp）は対象外とする。
- `lint:md`・`lint:fm`・`validate:schema` を流し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作って区分と行の文案を書く。利用者への影響が無ければ『なし』と書く。

## 4. 作業内容

| No  | 作業                                         | 担当                  | 状態 | メモ |
| --- | -------------------------------------------- | --------------------- | ---- | ---- |
| 1   | 標準に表の形と章の名前を書く                 | DEV                   | open | -    |
| 2   | 手本の 3 件（bac・bdd・cdfd-d2）を書き換える | DEV                   | open | -    |
| 3   | 残りの書き換えの対象の一覧を作る             | DEV                   | open | -    |
| 4   | 検査と親の検証                               | DEV                   | open | -    |
| 5   | 実物での確かめと close                       | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
