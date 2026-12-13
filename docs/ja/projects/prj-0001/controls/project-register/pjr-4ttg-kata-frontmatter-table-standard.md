---
specdojo:
  id: prj-0001:pjr-4ttg-kata-frontmatter-table-standard
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-12T15:00:35Z"
  completed_at: "2026-12-13T00:30:21Z"
  conclusion: "2 回目: 2 章の名前に「用語定義」を足し（3 つから選ぶ・2 章に規則を置かない）、stsd・sch・ifd-mermaid・stsd-mermaid・cdfd-d2・cdfd-mermaid の 2 章を改めて規則を記述ガイドへ移した（cli feature/kata 9cc9a7e）"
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

2 回目（2026-12-13、位置づけの章に「用語定義」だけの場合を足す）:

- rulebook-authoring-standard の 4 章の表の 2 章の行と、「章の名前」の小節を直す。2 章の名前は中身に合わせて `位置づけと用語定義`（両方を書く）・`位置づけ`（用語定義を置かない）・`用語定義`（他の文書との関係を書かず、用語の定義だけを置く）の 3 つから選ぶと書く。2 章には規則（どう書くか）を置かず、本文要件か記述ガイドに置くと書く。標準の禁止事項の表に関係する行があれば合わせる。
- 次の 4 件の 2 章の名前を `用語定義` に改める: stsd-rulebook・sch-rulebook・ifd-mermaid-rulebook・stsd-mermaid-rulebook。stsd-mermaid の 2 章にある分岐の描き方の規則の 1 文（「同じイベントによる分岐は疑似状態を置かず…」）は、同じ rulebook の本文要件か記述ガイドの、分岐を扱う箇所へ移す。
- 手本の cdfd-d2-rulebook と cdfd-mermaid-rulebook の 2 章を `用語定義` に改める。2 章にある名付けの規則（ノード ID と表示ラベルの付け方、イベントの文の形）は、同じ rulebook の記述ガイド（命名の箇所があればそこ）へ移し、2 章には用語の意味（ノード ID・表示ラベル・見直し・イベントなど）だけを残す。cdfd-mermaid から cdfd-d2 の章を名前で参照している箇所（「位置づけと用語定義」）は新しい章の名前に直す。
- ほかの rulebook・sample・文書で、上の 6 件の 2 章を章の名前で参照している箇所があれば新しい名前に直す（`git grep` で確かめ、見つけた箇所と直した箇所を対応結果に書く）。上の 6 件以外の rulebook の 2 章は変えない。
- 中身は移すだけとし、規則の意味を変えない。移した文と移した先を対応結果に書く。
- `lint:md`・`lint:fm` を流し、親の検証を通す。`validate:schema` はオーケストレーターが feature/kata で流す。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に 2 回目の文案を足す。

## 4. 作業内容

| No  | 作業                                         | 担当                  | 状態 | メモ                                                                                                                                       |
| --- | -------------------------------------------- | --------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | 標準に表の形と章の名前を書く                 | DEV                   | done | 標準に「章の名前」「推奨 Frontmatter 項目の章の形」「禁止事項の章の形」の小節を追加し、標準自身の禁止事項も表にした                        |
| 2   | 手本の 3 件（bac・bdd・cdfd-d2）を書き換える | DEV                   | done | 中身は移しただけ。cdfd-d2 は `本文構成（標準テンプレ）` を `本文要件` に改名                                                               |
| 3   | 残りの書き換えの対象の一覧を作る             | DEV                   | done | 対応結果の「残りの書き換え対象」に記載                                                                                                     |
| 4   | 検査と親の検証                               | DEV                   | done | 親の検証で prettier・lint:md:changed・lint:fm:changed が通過。validate:schema はオーケストレーターが feature/kata で流し通過（2026-12-13） |
| 5   | 実物での確かめと close                       | specdojo-orchestrator | done | 完了条件 6 項目を feature/kata の差分と対応結果で確かめた                                                                                  |

## 5. 対応結果

### 5.1. 実施内容

- `cli/docs/ja/specdojo/standards/rulebook-authoring-standard.md` に次を追加した。
  - 「章の名前」: 位置づけの章は `位置づけ` / `位置づけと用語定義`、本文の要件の章は `本文要件`、推奨 Frontmatter 項目の章は `推奨 Frontmatter 項目` の 1 つだけとする。
  - 「推奨 Frontmatter 項目の章の形」: 冒頭 1 文でメタ情報標準と schema を参照し、列を「項目・値・必須・説明」、行を `type` の値・`rulebook` の ID・型で使う任意の項目と関係に限る。記法の型は表を置かず、独立 YAML の型は固有の必須キーも表に含める。
  - 「禁止事項の章の形」: 列は「禁止事項・理由」の表。標準自身の禁止事項も表にし、章の名前の違反を 1 行足した。
- 手本 3 件を書き換えた（`cli/docs/ja/specdojo/rulebooks/`）。
  - `bac-rulebook.md`（Markdown の型）: 推奨 Frontmatter 項目を表にし、禁止事項を表にした。
  - `bdd-rulebook.md`（独立 YAML の型）: 既存の表の列を「項目・値・必須・説明」に直し、固有の必須キーを残した。禁止事項を表にした。
  - `cdfd-d2-rulebook.md`（記法の型）: 推奨 Frontmatter 項目を「表を置かず主の rulebook に従う」1 文にし、`本文構成（標準テンプレ）` を `本文要件` に改名した。禁止事項の表から `<!-- prettier-ignore -->` を外した。

### 5.2. 既存の記述と schema の食い違い

- 確認できた食い違いはない。bac の `type: requirement`・bdd の `type: data` は既存の記述のまま移した。schema（`bdd.schema.yaml` など）との照合は親の `validate:schema` で行う。
- _ASSUMPTION_: bdd の禁止事項の「理由」は既存の見出し語（二重管理・不整合など）から短く起こした。既存の記述に理由の文がなかったため。

### 5.3. 残りの書き換え対象

`cli/docs/ja/specdojo/rulebooks/` の `*-rulebook.md` は 113 件（`*-rulebook.md` の合計）。手本 3 件と、移行方針だけの廃止の型 4 件（cld・cstd・dec・ntp）を除いた 106 件が対象。次の件数は見出しの正規表現（grep）で数えた。

| 直しの種類                                                                               | 件数 | ファイル（`-rulebook.md` を省く）                                                                                                                                                                                                                                                               |
| ---------------------------------------------------------------------------------------- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 章の名前: `本文構成（標準テンプレ）` を `本文要件` へ                                    | 19   | `prj-issues-and-approach`・`etc-index`・`dct`・`cdfd-mermaid-sequence`・`tml`・`cdfd-d2-sequence`・`pm-communication-plan`・`sch`・`opd`・`nfr-reliability`・`opr-index`・`nfr-integrity`・`pjr`・`opd-index`・`pm-change-request-log`・`cdfd-mermaid`・`prj-scope`・`prj-charter`・`stc-index` |
| 章の名前: `推奨メタ項目`・`推奨 Frontmatter・メタ情報項目` を `推奨 Frontmatter 項目` へ | 4    | `ifx-file`・`dct`・`pm-members`・`pm-roles`                                                                                                                                                                                                                                                     |
| 章の名前: `位置づけ（他ドキュメントとの関係）` を `位置づけ` へ                          | 7    | `utc-index`・`utc`・`itc`・`atc-index`・`stc`・`stc-index`・`etc`                                                                                                                                                                                                                               |
| 禁止事項: 箇条書きなどを「禁止事項・理由」の表へ                                         | 59   | 禁止事項の章に `禁止事項` と `理由` の列の表を持たないもの（手本 3 件と廃止の 4 件を除く）。表を持つ 47 件は列名と形の確認だけ                                                                                                                                                                  |
| 推奨 Frontmatter 項目: 共通の項目を表から外し、列を「項目・値・必須・説明」へ            | 全件 | 章を持つ全 rulebook。記法の型（`*-mermaid-*`・`cdfd-d2-sequence` など）は表を外して 1 文にする。独立 YAML の型（dct・sch など）は固有の必須キーを残す                                                                                                                                           |

- 備考: `dct` は上の 3 つの章の名前の行のうち 2 つ（`本文構成`・`推奨メタ項目`）に当たる。章の名前の直しと同時に、章番号と章への参照（`本文構成（標準テンプレ）` を指す本文・標準・exec テンプレ）も直す。
- 備考: 推奨 Frontmatter 項目の章を持たない rulebook（`本文要件` が 4 章にあるもの）は、章を足すか省略理由を書くかの判断が要る。件数は後続の項目で数える。

### 5.4. 2 回目（2 章に「用語定義」だけの場合を足す）

- 標準（`cli/docs/ja/specdojo/standards/rulebook-authoring-standard.md`）: 4 章の表の 2 章の行を「位置づけ系の章」とし、`章の名前` の小節に 3 つの名前（`位置づけと用語定義`・`位置づけ`・`用語定義`）の使い分けと「2 章に規則を置かない」を書いた。禁止事項の表の章の名前の行を直し、「2 章に規則を置く」の行を足した。
- 2 章を `用語定義` へ改名した 6 件: stsd・sch・ifd-mermaid・stsd-mermaid・cdfd-d2・cdfd-mermaid（`-rulebook.md`）。
- 移した文と移した先:
  - stsd-mermaid: 「同じイベントによる分岐は疑似状態を置かず…」の 1 文を、記述ガイドの「分岐と自己遷移」の箇条書き先頭へ移した。
  - cdfd-d2: ノード ID・表示ラベルの付け方、イベントの文の形を新設の記述ガイド「ノード ID と表示ラベルの付け方」へ移した。2 章にはノード ID・表示ラベル・見直し・イベントの意味だけを残した。
  - cdfd-mermaid: 表示ラベルの領域 ID 併記、ノード ID と表示ラベルの分け方、イベントの文の形を記述ガイド「ノードとコンテナ」の先頭へ移した。2 章にはノード ID・表示ラベルの意味と、見直しの参照だけを残した。
- 章名で参照していた箇所と直した箇所:
  - cdfd-mermaid の 2 章にあった cdfd-d2 への参照「位置づけと用語定義」を「用語定義」に直した。
  - cdfd-d2-sequence の「ノード ID と表示ラベルの付け方」の参照先を、cdfd-d2 の「ノード ID と表示ラベルの付け方」に直した。
  - cdfd-mermaid-sequence の同じ参照先を、cdfd-mermaid の「ノードとコンテナ」に直した。
  - 上の 6 件を章名で参照するほかの箇所は、`grep` で見つからなかった。
- _ASSUMPTION_: cdfd-d2 に命名の箇所がなかったため、記述ガイドの末尾に 6.7 を新設した。
- `validate:schema` はオーケストレーターが feature/kata で流す。

### 5.5. CHANGELOG に書く事項

- 区分: なし
- 文案: なし（rulebook の記述標準と rulebook の書式の変更で、利用者の使い方に影響しない）。2 回目も同じ。

## 6. 関連ドキュメント

- [[specdojo:rulebook-authoring-standard|Rulebook 記述標準]]
- [[specdojo:bac-rulebook]]
- [[specdojo:bdd-rulebook]]
- [[specdojo:cdfd-d2-rulebook]]
- [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]
