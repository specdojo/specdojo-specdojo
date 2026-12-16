---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-g322-20261216t222201z-d9ef6c10
  type: exec-result
  task_id: T-DOC-GRADE-1216-G322
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-G322/20261216T222201Z-d9ef6c10/plan.md
  started_at: "2026-12-16T22:22:13.463Z"
  completed_at: "2026-12-16T22:29:22.798Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/reference-authoring-standard.md
---

# Edit Result

## 1. 実施内容

- リファレンス記述標準について、採点の指摘 F001〜F010 をすべて扱った。ただし F007 の提案のうち、番号付き手順の一律禁止は、決まりの意味が変わるため採用せず、判断が要る指摘として申し送る。
- 重複していた規定を 1 か所ずつに統合した。冒頭構成（H1、英語名、概要文、導入ブロック）は本文スキーマに合わせ、禁止事項には理由と違反例を添え、廃止と改名は正本への参照に置き換えた。
- executor の `prettier` と `markdownlint` の確認は通過した。親 runner が実行した適用対象の検査も通過し、変更対象に該当しない検査は非適用となった。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/standards/reference-authoring-standard.md`: 章名「Frontmatter とファイル名」を「Frontmatter 規約」に変え、冒頭構成を本文スキーマに合わせた。正本、guide への委譲、静的な複製、exec plan に関する重複を整理し、基本方針や更新と正本の管理にあった項目の一部を禁止事項へ統合した。該当する名前が確認できない `reference_materials` の禁止項目は削除した。禁止事項には理由と違反例を添え、廃止と改名は正本への参照に置き換えた。

## 3. 申し送り

- 見出しの変更: F002 の解消のため「Frontmatter とファイル名」を「Frontmatter 規約」に変えた。参照元は `cli:docs/ja/specdojo/standards/document-metadata-standard.md` の「適用範囲」で、すでに新しい名前を指しているため修正は不要。旧名の参照は cli の docs・src・tests に無い。
- 判断が要る指摘（F007 の一部）: 提案にある「番号付き手順を置かない」の一律禁止は採らなかった。既存の `command-reference.md` と `specdojo-config-reference.md` に番号付きリストがあり、決まりの意味が変わるため。選択肢は (a) 今回の「guide が扱う内容を書き写さずリンクだけを置く」のままにする、(b) 番号付き手順を一律に禁止し、既存の該当箇所を guide へ移す。
- 削除・統合の記録: 基本方針から guide への委譲と静的な複製の 2 項目を、更新と正本の管理から「リファレンスにしか存在しない値や規則」の項目を、それぞれ禁止事項へ統合した。禁止事項の `reference_materials` の項目は、該当する名前が cli の src・schema・標準に無いため削除した。
- 参照した根拠: 宣言された文書に加え、指摘を実装と正本に照らすため `reference-content.schema.yaml`、`reference-frontmatter.schema.yaml`、`guide-authoring-standard.md`、`command-reference.md`、`sidebar-config.ts` を読み取り専用で確認した。rulebook・recipe・sample は `_MISSING_` のため適用なし。
- rate limit後に carbon-executor から opus-executor へ切り替え、2026-12-16T22:27:30.121Z に再開

## 4. 進め方と型の適用

対象成果物に適用する rulebook・recipe・sample はいずれも `_MISSING_` のため適用せず、既存の記述を基礎に、指摘の該当箇所を修正した。宣言された文書に加え、指摘を実装と正本に照らす目的で `reference-content.schema.yaml`、`reference-frontmatter.schema.yaml`、`guide-authoring-standard.md`、`command-reference.md`、`sidebar-config.ts` を読み取り専用で確認した。F007 の一律禁止を採らなかった根拠は、既存の `command-reference.md` と `specdojo-config-reference.md` に番号付きリストがあることである。削除と統合の対象は申し送りに記録されている。
