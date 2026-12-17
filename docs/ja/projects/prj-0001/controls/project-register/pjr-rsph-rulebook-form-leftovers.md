---
specdojo:
  id: prj-0001:pjr-rsph-rulebook-form-leftovers
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-12T17:58:56Z"
  completed_at: "2026-12-17T20:54:01Z"
  conclusion: rulebook の章の形の残りを標準にそろえ、cli の develop へ取り込んだ（a75feba）。
  derived_from:
    - PJR-5W18
  commit_type: docs
---

# PJR-RSPH rulebook の章の形の残り（推奨 Frontmatter 項目の章に残る規則の置き場など）を片付ける

## 1. 概要

5W18 の書き換えの後に残った、推奨 Frontmatter 項目の章の表以外の規則（pjr・pm-plan・prj-overview・prj-issues-and-approach）の置き場、記法の型の 1 文の言い回し、ほかの文書の古い章名の参照、推奨 Frontmatter 項目の章が無い rulebook の扱いを決めて直す

## 2. 入力

- 2026-12-13 の照合（オーケストレーター）: pjr・pm-plan・prj-overview の推奨 Frontmatter 項目の章に、項目の意味の規則や運用の記述の箇条書きが残る。prj-issues-and-approach の同じ章に記述例の YAML がある
- 記法の型 cdfd-mermaid・cdfd-mermaid-sequence・cdfd-d2-sequence の 1 文には、手本の『表を置きません』の言い回しが無い
- sample-authoring-standard などが古い章名『本文構成（標準テンプレ）』を名前で参照している（PJR-THEM の対応結果）
- 推奨 Frontmatter 項目の章が無い rulebook: mm・pr・sch・tml・dct-index と `*-mermaid` の記法の型など。足すか、省略の理由を書くかを決める

- 版の計画（indie、2026-12-17）: 0.19.0 に含める

## 3. 完了条件

対象は `cli:docs/ja/specdojo/rulebooks/`。正本は `rulebook-authoring-standard` の「推奨 Frontmatter 項目の章の形」と「章の名前」で、標準そのものは変えない。

- `pjr`・`pm-plan`・`prj-overview` の「推奨 Frontmatter 項目」の章に残る表以外の規則を、内容に応じて「本文要件」か「記述ガイド」へ移している。表の 1 項目の意味だけを述べるものは、表の説明の列へまとめてよい。規則の意味・強さ・数を変えず、移した先に同じ規則があれば 1 つにまとめる。
- `prj-issues-and-approach` の同じ章にある記述例の YAML を「記述ガイド」へ移すか、sample に同じ例があれば外している。どちらにしたかの理由を対応結果に書く。
- `cdfd-mermaid`・`cdfd-mermaid-sequence`・`cdfd-d2-sequence` の同じ章の文が、`cdfd-d2` と同じく「記法の型のため表を置きません。」で始まる。
- 章がない rulebook のうち、`mm`・`pr`・`sch`・`dct-index` には、決まった形の章を「ファイル命名・ID規則」の次に足している。項目は、schema・実装・sample にあるものだけを書き、新しい決まりを作らない。`cnd-mermaid`・`cpd-mermaid`・`cxd-mermaid` は記法の型のため、1 文の章を足すか省略の理由を 1 文で書くかを、ほかの記法の型にそろえて決め、理由を対応結果に書く。非推奨の `cld`・`cstd`・`dec`・`ntp`・`tml` は変えない。
- 章を足して番号が変わる場合は、その章を番号で指す参照がないことを確かめる。動かした規則や章を指す参照（型・標準・ガイド・`src` のテスト）を直している。
- 文書 ID・`status`・章の名前と、対象以外の rulebook は変えない。sample・recipe・template は、参照が壊れる場合だけ直す。`CHANGELOG.md`・依存・`package.json`・保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に文案を書く。
- 古い章名「本文構成（標準テンプレ）」の参照は、標準の悪い例 1 か所だけが残ることを 2026-12-18 に確かめた。直さない。
- 文書の検査とテストは親の検証で確かめる。型の grade は、run の後にオーケストレーターが行う。executor は、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業                                                  | 担当         | 状態 | メモ                                                            |
| --- | ----------------------------------------------------- | ------------ | ---- | --------------------------------------------------------------- |
| 1   | 4 件の章から規則と例を移す                            | DEV          | done | 3 件の規則を移し、1 件の例を外した                              |
| 2   | 記法の型の文をそろえ、章がない rulebook に章を足す    | DEV          | done | 文を 3 件でそろえ、章を 7 件に足した                            |
| 3   | 差分を読み、型を grade して cli の develop へ取り込む | orchestrator | open | run の後にオーケストレーターが行うため、executor では実行しない |

## 5. 対応結果

変更したのは `cli:docs/ja/specdojo/rulebooks/` の 14 件で、文書 ID・`status`・既存の章の名前は変えていない。

### 5.1. 章から移した規則と例

- `pjr`: 項目の意味と関係、日時と日付の使い分け、Register event と責務境界を「本文要件」の 3 つの節へ移した。`difficulty` の省略時の扱いは表の説明の列へまとめた。章の冒頭にあった `id` の形式は「ID規約」に同じ規則があるため 1 つにまとめ、`status` の値は「構造化フィールドの意味と関係」の規則にまとめた。
- `pm-plan`: `based_on` とカタログの依存関係の規則を「本文要件」へ移した。
- `prj-overview`: 検査・改訂・追従の 4 つの規則と、項目を `specdojo:` 配下に置く規則を「記述ガイド」の「メタ情報の確認と改訂の追従」へ移した。
- `prj-issues-and-approach`: 記述例の YAML は移さずに外した。sample の Frontmatter に同じ項目と同じ 3 件の `based_on` の例があり、完成例の正本は sample と標準が定めているため。ID の例は「ファイル命名・ID規則」に残る。

### 5.2. 記法の型の文と、足した章

- `cdfd-mermaid`・`cdfd-mermaid-sequence`・`cdfd-d2-sequence` の文を「記法の型のため表を置きません。」で始めた。
- `mm`・`pr`・`sch`・`dct-index` は「ファイル命名・ID規則」の次に章を足した。項目は schema と sample にあるものだけとした。
- `mm`・`pr` の「全体方針」にあった `type` の値は、足した表へまとめた。`sch` の `rulebook` の宣言と、`dct-index` の「ルート項目」のうち `type`・`rulebook`・`title`・`project_id`・`size` も、足した表へ移した。
- `cnd-mermaid`・`cpd-mermaid`・`cxd-mermaid` は省略の理由を書かず、1 文の章を足した。`includes` から適用するほかの記法の型（`cdfd-d2`・`stsd-mermaid` など）が 1 文の章を持つため。この 3 件には「ファイル命名・ID規則」の章がないので、「全体方針」の次に置いた。

### 5.3. 参照の確認

- 番号が変わった章と動かした節を番号で指す参照は、cli の `docs`・`src`・`tests` を検索して見つからなかった。「生成一覧と派生ビュー」など章タイトルの参照は、タイトルを変えていないため直していない。

### 5.4. CHANGELOG に書く事項

`[Unreleased]` の「変更」に書く文案:

> rulebook の「推奨 Frontmatter 項目」の章の形を、rulebook 記述標準にそろえました。`pjr`・`pm-plan`・`prj-overview` の表以外の規則を本文要件・記述ガイドへ移し、`mm`・`pr`・`sch`・`dct-index` と C4 の Mermaid 記法の型 3 件に章を足しています。規則の内容は変えていません（PJR-RSPH）。

### 5.5. 残課題

- 型の grade と cli の develop への取り込みは、オーケストレーターが行う。

## 6. 関連ドキュメント

- 根拠: [[specdojo:rulebook-authoring-standard|Rulebook 記述標準]]
- 影響先: [[specdojo:pjr-rulebook|プロジェクト登録簿 作成ルール]]、[[specdojo:pm-plan-rulebook|プロジェクト管理計画 作成ルール]]、[[specdojo:prj-overview-rulebook|プロジェクト概要 作成ルール]]、[[specdojo:prj-issues-and-approach-rulebook|プロジェクト課題と解決アプローチ 作成ルール]]、[[specdojo:mm-rulebook|議事録 作成ルール]]、[[specdojo:pr-rulebook|進捗報告 作成ルール]]、[[specdojo:sch-rulebook|スケジュール作成ルール]]、[[specdojo:dct-index-rulebook|成果物カタログ（インデックス）作成ルール]]
