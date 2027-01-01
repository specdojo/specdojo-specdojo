---
specdojo:
  id: prj-0001:pjr-mr2x-kata-bdd-config-files
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: PM
  registered_at: "2027-01-01T10:17:41Z"
  derived_from:
    - PJR-1HKX
---

# PJR-MR2X 業務データ辞書の型が、設定ファイルと入れ子の構造を書けない

## 1. 概要

キーの項目が必須で、1 つしか無い設定や連想配列のキーで識別する対象を書けない。入れ子の位置、オブジェクトと配列の型、親の下にある項目の schema との対応も書き方が無い

## 2. 入力

- 2026-12-31〜2027-01-01 の full の文書作り（PJR-1HKX）で、実行者と採点が書き残した気づきをまとめたもの。案は実行者の提案で、決まりではない
- `specdojo:bdd-rulebook` の「entities の構成」と「業務要件と参照整合の手動照合」。参照型の `key_fields` は正本の実在項目が必要だが、設定ファイルのように識別項目が無い単一の対象や、連想配列のキー（`providers`・`routing`）で識別する対象を書けず困った。直し方の案: 置き場や連想配列のキーを識別に使う場合の書き方を rulebook に追加する。（実行 `T-FULL-DOCS-028T`）
- `specdojo:bdd-rulebook` の「fields の構成」。`physical_name` は `lower_snake_case` だけなので、`run.register_execution` のような入れ子の位置を項目で示せず、説明に書いた。直し方の案: field に任意の位置指定（ポインタ）の項目を足すか、説明で示す書き方を明記する。（実行 `T-FULL-DOCS-028T`）
- specdojo:bdd-rulebook「entities の構成」。`key_fields` が全エンティティで必須のため、識別子の無い構成要素（成果物グループ、完了条件）をエンティティにできない。親の fields の注釈で扱った。直し方の案: 識別子を持たない値の扱いを rulebook に書く。（実行 `T-FULL-DOCS-0VT9`）
- specdojo:bdd-rulebook「業務要件と参照整合の手動照合」。参照型のキーは正本の実在項目に対応させる条件だが、親から引き継ぐキー（成果物定義の `project_id` は dct.schema.yaml の DeliverableItem ではなくルートにある）の扱いが無い。fields の説明で引き継ぎを明記した。直し方の案: 親から引き継ぐキーを認め、説明に引き継ぎ元を書くと定める。（実行 `T-FULL-DOCS-0VT9`）
- `specdojo:bdd-rulebook` の「entities の構成」と `bdd.schema.yaml` は `key_fields` を必須とするが、設定ファイルのようにリポジトリに 1 つだけの管理単位には識別子が無い。今回は `version` をキーの欄に置き、説明に理由を書いた。直し方の案: 単一の管理単位では `key_fields` の省略を許すか、書き方を定める。（実行 `T-FULL-DOCS-7CG7`）
- `specdojo:bdd-rulebook` の「fields の構成」の `type` には、オブジェクト・配列を表す値が無い。スタンドアロン定義で入れ子の設定（ローカル設定の `projects` など）を項目にできず、説明文に書いた。直し方の案: `object`・`array` を追加するか、入れ子は別エンティティに分けると明記する。（実行 `T-FULL-DOCS-7CG7`）
- `specdojo:bdd-rulebook` の「entities の構成」。`key_fields` は必須だが、設定ファイル単位のように識別項目を持たないエンティティの書き方が無く、仮定として残すかどうかで迷った。直し方の案: 単一の設定単位は置き場などの辞書上のキーを `fields` に置き、正本の項目ではないことを説明に書く、という指針を足す。（実行 `T-FULL-DOCS-7SZP`）
- `specdojo:bdd-rulebook` の「entities の構成」と「schema があるエンティティ」。Frontmatter の schema のように、項目がラッパーキー（`specdojo`）の下にある場合の `schema_ref` のポインタと `physical_name` の対応の書き方が定まっていない。今回は `description` で対応を説明した。直し方の案: `schema_ref` に JSON ポインタ（例: `#/properties/specdojo`）を付けるか、ラッパー配下の項目は `description` で対応を示すと明記する。（実行 `T-FULL-DOCS-VGG9`）
- `specdojo:bdd-rulebook` の本文要件で `key_fields` は必須だが、生成物のように自然なキーを持たない単位や、`schema_ref` の先が map（キーと値）の場合に、注釈項目と正本の項目の対応の書き方が無い。今回は ID と配置先を項目名にして、description で map との対応を説明した。直し方の案: rulebook の「スキーマ・実装参照と選定基準」に、map を参照するときの書き方と、キーの無い単位の扱いを足す。（実行 `T-FULL-DOCS-Y6JV`）

## 3. 完了条件

- 識別する項目を持たない単一の対象と、連想配列のキーで識別する対象の書き方が、rulebook と schema の両方にある。
- 入れ子の位置と、オブジェクト・配列を表せる。
- 表示用のページで正規表現を含む制約が lint に落ちない。
- 型を変えたときは、対応する sample・template・recipe と英訳の要否をそろえて確かめている。全体のテストと検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                       | 担当 | 状態 | メモ |
| --- | -------------------------- | ---- | ---- | ---- |
| 1   | 直す範囲と直し方を決める   | PM   | open | -    |
| 2   | 型と、要るなら道具を直す   | DEV  | open | -    |
| 3   | 今回の文書に当てて確かめる | QE   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
