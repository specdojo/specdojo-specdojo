---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-crq6-20261216t223503z-3f77136d
  type: exec-result
  task_id: T-DOC-GRADE-1216-CRQ6
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-CRQ6/20261216T223503Z-3f77136d/plan.md
  started_at: "2026-12-16T22:35:15.028Z"
  completed_at: "2026-12-16T22:39:23.470Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/rulebook-authoring-standard.md
---

# Edit Result

## 1. 実施内容

- Rulebook 記述標準の採点指摘を直した。対象ファイル 1 件の差分は、追加 39 行、削除 62 行である。
- F001〜F005、F008〜F010、F012〜F015 は本文を修正し、F006 は元の指摘の解消により対応した。
- F007 は必須や例外の範囲を変える判断が要るため、本文を変えていない。F011 は現行の正本と合わないため、修正不要とした。
- executor の `prettier` と `markdownlint` は成功した。親 runner の適用対象の検査（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema`）も成功し、ほかの検査は変更種別により非適用だった。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/standards/rulebook-authoring-standard.md`: ID 規則の参照先を ID・ファイル命名標準へ改めた。`サンプル` 章、本文からのリンク、2 章に規則を置かないこと、用語定義、template の骨組み、`target_format` 未記載時の扱いは、それぞれ 1 か所にまとめた。`type` 照合の詳細は削り、宣言が照合の正本になる旨とドキュメントメタ情報標準の `共通原則` への参照を残した。Frontmatter の項目表に `includes` を追加して書き方を記載した。`サンプル` 章は経過措置を廃止して置かない規則に改め、補完の要否を判断する条件を 5 観点で具体化した。章参照の例は `本文要件` に改め、目印の表記はインラインコードにした。

## 3. 申し送り

- 判断が要る指摘（F007）: `標準章構成` の「不要な章は省略可」と、表の必須（○）の指定が食い違い、必須の章を省略できるか判定できない。現行の `cnd-mermaid-rulebook`・`cxd-mermaid-rulebook`・`cpd-mermaid-rulebook` は、必須の `ファイル命名・ID規則`・`本文要件`・`記述ガイド` を持たない。選択肢は次の 3 つ。(A) 省略できるのは `任意` の章だけとし、3 件の rulebook に章を足す。(B) 省略できるのは `任意` の章だけとし、`includes` で適用する記法の rulebook を例外とする。(C) 必須の章も理由を書けば省略できると明記する。必須・例外の範囲を変える判断になるため、本文は変えていない。
- F011 は修正不要: `standard-authoring-standard.md` の `標準章構成` は、記述標準（`*-authoring-standard.md`）では `基本方針` の章も省略理由も置かなくてよいと定めている。指摘は現行の正本と合わない。
- 削除・統合の記録: `禁止事項` の表から、番号なし見出し、末尾の `.` の省略、番号のみの章参照、sample などへのリンク章、役割と承認の記載、2 章と本文の要件の章の名前、2 章に規則を置くことの 7 行を除いた。規則と必要な理由は `見出しレベルと章番号の原則`・`標準章構成`・`章の名前`・`記述ガイド` にあり、`禁止事項` の冒頭で参照している。`適用範囲` と導入文にあった共通原則・schema へのリンクは `Frontmatter 規約` へ、抽象語と実装詳細の注意は `禁止事項` の表へ統合した。
- 他文書の追従候補: `sample-authoring-standard.md` に、対応 rulebook の `本文構成（標準テンプレ）` に従うという古い章名の参照が残る。現行の章名は `本文要件`。本タスクの対象外のため変更していない。
- 編集用に作った `tmp/edit.py` が project の worktree に未実行のまま残っている。削除コマンドが許可されなかったため。`tmp/` 配下なので commit の対象外。
- rate limit後に carbon-executor から opus-executor へ切り替え、2026-12-16T22:36:24.216Z に再開

## 4. 進め方と型の適用

fully-guided の磨き込みとして、plan に展開された採点の指摘を対象に既存の記述を直した。plan 上の rulebook、recipe、sample は `_MISSING_` である。 `includes` の書き方は schema と `cli:src/kata/kata.ts` に照らして記載した。`サンプル` 章の経過措置は、ja の rulebook に該当章が 0 件であることを確認して廃止した。同じ規則の重複は 1 か所にまとめた。`禁止事項` から除いた行などの削除・統合の内訳は、申し送りに記録されている。 未解消の F007 は、「不要な章は省略可」と表の必須（○）の指定が食い違うことが理由である。次のアクションは、申し送りの選択肢から省略と例外の範囲を判断することである。F011 は、`standard-authoring-standard.md` の `標準章構成` が記述標準に `基本方針` の章も省略理由も求めていないため、修正しなかった。
