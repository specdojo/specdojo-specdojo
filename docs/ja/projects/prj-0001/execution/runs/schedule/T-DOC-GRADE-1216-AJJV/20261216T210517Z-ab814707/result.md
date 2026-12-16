---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-ajjv-20261216t210517z-ab814707
  type: exec-result
  task_id: T-DOC-GRADE-1216-AJJV
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-AJJV/20261216T210517Z-ab814707/plan.md
  started_at: "2026-12-16T21:05:30.863Z"
  completed_at: "2026-12-16T21:20:39.396Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/standard-authoring-standard.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/specdojo/standards/standard-authoring-standard.md` の採点指摘のうち、F001・F008（正本参照）、F002（重複の削減）、F003（検証方法）、F007（`must` と `should` の表現）、F009 の前半（共通ラベル表記）を解消したと executor が報告している。
- F005、F006、F009 の後半は、決まりの変更や見出し名の扱いに関わるため未解消である。F004 もこれらの判断に関わる部分が残る。判断内容と選択肢は申し送りに示されている。
- F010 は、インラインコード内の目印にも一致する機械検出の誤りと executor が判断し、記法の説明として残した。
- 親 runner の検証では `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema` のうち、適用されて実行されたものが成功した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/standards/standard-authoring-standard.md`: ファイル名・ID 規則の参照先の修正、重複した記述の削減、`must` と `should` の表現の整理、共通ラベル表記の統一を行い、運用ルールに `npm run lint:fm` と `npm run lint:md` による検証と、章構成・規範の判定可能性を目視確認することを追記した。差分は 26 行追加、40 行削除である。

## 3. 申し送り

- 判断が要る指摘（F005 / F004 の DC-003 の一部）: `標準章構成（*-standard.md）` の冒頭文「章構成は以下を原則とする。不要な章は省略可だが、省略理由を記載することを推奨する。」と、同章の表が `目的・適用範囲`・`基本方針`・`規範本体`・`禁止事項` を必須（`○`）、他を `任意` と分けている記述が食い違っており、必須章の省略可否と章タイトル・順序の固定可否を決まりの変更なしには確定できない。選択肢: (1) 省略可は表の `任意` 章に限り、必須（`○`）章は省略不可とする（既存の `基本方針` を持たない standard 群の追従または例外規定が必要） / (2) 必須（`○`）章も省略理由を本文に明記した場合（または定めた例外範囲）に限り省略可とし、省略理由の記載を推奨から必須にするか決める。あわせて、章の順序・番号・タイトルを完全固定とするか、`規範本体` の分割や主題別の章タイトルを認めるかを決定する必要がある。
- 判断が要る指摘（F006 / F004 の DC-001）: `適用範囲` が `docs/ja/specdojo/standards/` 配下のすべての `*-standard.md` を対象とし `標準章構成（*-standard.md）` の表が `基本方針` を必須（`○`）と定めている記述と、本書自身（および `specdojo:rulebook-authoring-standard`・`specdojo:recipe-authoring-standard` 等の記述標準 `*-authoring-standard.md` 群）に `基本方針` 章も省略理由もない実態が食い違っている。選択肢: (1) 記述標準（`*-authoring-standard.md`）を `標準章構成（*-standard.md）` の例外範囲として明記する / (2) 本書を含む記述標準にも `基本方針` 章を必須として適用し、本書へ `基本方針` 章を追加して以降の章番号を繰り下げる / (3) F005 で必須章の条件つき省略を認める判断を採る場合に限り、本書に `基本方針` の省略理由を追記する。
- 見出しの名前を変える必要がある指摘の参照元（F009 後半）: `標準章構成（*-standard.md）` の表の章タイトル（`目的・適用範囲` / `運用・見直しルール`）と本書の章タイトル（`## 1. 適用範囲` / `## 8. 運用ルール`）の統一は、見出しの名前を変えない方針および上記 F005/F006 の判断に依存するため据え置いた。参照元の調査結果: 他文書から本書の章タイトルを参照している箇所は `cli:docs/ja/specdojo/standards/document-metadata-standard.md`（28行目: `Frontmatter 規約`）のみであり、`適用範囲` および `運用ルール` を章タイトルで参照している他文書・本書内箇所はない。
- 誤った指摘として削除しなかった事項（F010: `vp-qe-config-validity`）: `記述ガイド` の `_TODO_` / `_ASSUMPTION_` は未解決の仮置きではなく共通ラベル記法の定義そのものである。`cli:src/grade/plan.ts` の `deterministicResults` がインラインコードを含め `/(?:_TODO_|_ASSUMPTION_)/` で行単位マッチすることによる機械誤検出であるため、`specdojo:document-metadata-standard` の `文脈の目印` に沿ってインラインコード表記へ整えたうえで記法の説明として残した。
- 適用外の検証: `specdojo catalog validate`（成果物の変更が cli:docs/ja/specdojo/standards/standard-authoring-standard.md のみであり、docs/ja/projects/ 配下に及ばないため）
- 適用外の検証: `npm run validate:history-links --prefix cli`（履歴蓄積ファイル（`controls/project-register/pjr-*.md` や既存の plan.md・result.md）を変更していないため）
- 適用外の検証: `npm run validate:schema:file --prefix cli`（YAML ファイル（`*.yaml` / `*.yml`）を変更していないため）
- 適用外の検証: `specdojo catalog build`（成果物カタログ（`dct-*.yaml`）を変更していないため）
- 適用外の検証: `specdojo register build`（登録簿一覧（pjr-index.md）を変更していないため）
- 適用外の検証: `specdojo exec refresh`（Schedule（`sch-*.yaml`）を変更していないため）

## 4. 進め方と型の適用

plan では rulebook・recipe・sample がいずれも `_MISSING_` と指定されている。executor evidence には、参照した文書と参照しなかった文書の一覧、および削除・統合した箇所ごとの根拠は記録されていない。 指摘への対応として、F001・F008 は正本参照の修正、F002 は重複の削減、F003 は検証方法の追記、F007 は表現の整理、F009 の前半はラベル表記の統一で解消したと executor が報告している。 未解消の指摘と次のアクションは次のとおりである。F005 は、必須章を省略できるか、章の順序・番号・タイトルを固定するかの判断が必要である。F006 は、記述標準にも `基本方針` 章を適用するか、例外とするかの判断が必要である。F004 のうちこれらに関わる部分は、同じ判断の後に対応する。F009 の後半（章タイトルの統一）は、見出し名を変えない方針と F005・F006 の判断に依存するため据え置いた。F010 は誤検出と判断されている。選択肢と参照元の調査結果は申し送りを参照する。
