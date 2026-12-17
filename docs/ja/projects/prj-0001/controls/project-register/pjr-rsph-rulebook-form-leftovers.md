---
specdojo:
  id: prj-0001:pjr-rsph-rulebook-form-leftovers
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-12T17:58:56Z"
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

| No  | 作業                                                  | 担当         | 状態 | メモ |
| --- | ----------------------------------------------------- | ------------ | ---- | ---- |
| 1   | 4 件の章から規則と例を移す                            | DEV          | open | -    |
| 2   | 記法の型の文をそろえ、章がない rulebook に章を足す    | DEV          | open | -    |
| 3   | 差分を読み、型を grade して cli の develop へ取り込む | orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
