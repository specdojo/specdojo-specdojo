---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-yevy-20261216t234757z-fb5c1af0
  type: exec-result
  task_id: T-DOC-GRADE-1216-YEVY
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-YEVY/20261216T234757Z-fb5c1af0/plan.md
  started_at: "2026-12-16T23:48:09.232Z"
  completed_at: "2026-12-16T23:52:23.104Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/exec-human-finalize-standard.md
---

# Edit Result

## 1. 実施内容

- Human Finalize 実行標準の採点の指摘 17 件のうち、15 件を直した。
- F012（major）と F016（minor）は、確かめられた事実だけを本文に書いた。決まりの新設が要る部分は、判断が要る指摘として申し送る。
- ID・status・見出しの名前と、ほかの文書は変えていない。
- executor が対象ファイルに実行した prettier と markdownlint は成功した。親 runner が実行した検査に失敗はなく、変更内容により非適用となった検査がある。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/standards/exec-human-finalize-standard.md`: 採点の指摘に対応した。重複していた規範を「基本方針」の先頭の項目と判定基準の表に統合し、Frontmatter の表の一部は `exec-result-frontmatter.schema.yaml` への参照に置き換えた。実施手順のレシピや見直し先への参照を加え、result の `status` の記述を実装に合わせた。差し戻し時と対象を解決できない場合については、現在の事実と動作だけを書いた。

## 3. 申し送り

- 判断が要る指摘 F012（major）: 差し戻した human タスクをどのイベントで終えるかの規範がない。食い違う記述は 2 つ。(1) specdojo:exec-human-finalize-recipe の「全体の実行手順」は、手順 7 で差し戻しを記録した後、手順 8 で `exec complete` に進む。(2) specdojo:plan-result-lifecycle-guide は `blocked` を「障害や未充足条件によって停止した試行」とし、stsd-task-execution は完了を後続タスクの着手条件を満たす状態とする。選択肢: A. 差し戻しは `exec block` で終え、レシピの手順 8 を承認の場合に限る（推奨。後続が解放されない。イベントを確かめた過去の差し戻し 3 件はどれも `exec block` を記録していた）。B. `exec complete` で終え、手直しは別タスクで計画する（後続の依存が充足する）。C. `exec release` で着手可能に戻す。本文には、差し戻しでも `exec complete` を記録すると後続の依存が充足するという事実だけを書いた。
- 判断が要る指摘 F016（minor）: 対象を解決できず差し戻した後、catalog や索引を直してから result を作り直すかの規範がない。実装は claim し直すと同じ result を使い直し、本文と `targets` を展開し直さない（src/exec/results.ts の `scaffoldResult` と `resetResultForClaim`）。一方、レシピの「対象と完了条件の特定」は、チェックリストが未展開なら catalog の解決不備として差し戻すとだけ書く。選択肢: A. 同じ result を使い、人が `targets` とチェックリストを直す。B. 古い result を退避して claim で生成し直す。C. claim に展開し直す機能を足す。本文には現在の動作だけを書いた。
- F017 は誤検出に近い。指摘が指す `_TODO_` は未解決の論点ではなく、禁止事項を説明するインラインコードだった。F005 の重複の統合でその行を削除したため、結果として解消した。
- 指摘外の修正: Frontmatter の表の `status` の行は「完了結果に応じて lifecycle が更新する」としていたが、`exec complete` と `exec block` を扱う src/exec/core.ts の `runLockedEventCommand` はイベントを書くだけで result の `status` を更新しない。実装に合わせて直した。
- 統合・削除の記録: 「目的・適用範囲」の result への一元化、「基本方針」の一つの result への記録、「禁止事項」の plan を維持しない項目は、「基本方針」の先頭の項目に統合した。「本文」のプレースホルダを残さない記述と「禁止事項」の未確認項目を残したまま承認しない項目は、判定基準の表の result 記録の行に集約した。Frontmatter の表の `plan_ref` の行と必須の列は、exec-result-frontmatter.schema.yaml が検証するため schema への参照に置き換えた。
- 追加の記録: 「禁止事項」に、確定対象を task ID や過去の plan から推測しない項目を加えた。根拠は exec-human-finalize-recipe の「対象と完了条件の特定」。「基本方針」の承認の条件は、同レシピの「確定判断と記録」に基づく。
- 参照範囲: plan のフェーズ説明が指摘を実装・schema・ほかの正本に照らすよう求めているため、宣言された文書に加え、cli の src/exec、exec-result-frontmatter.schema.yaml、human finalize のレシピとテンプレート、exec-config-guide、exec-operation-guide、plan-result-lifecycle-guide、document-metadata-standard、command-reference、stsd-task-execution と、過去の差し戻しの実行記録を読み取り専用で確かめた。rulebook・recipe・sample は plan で `_MISSING_` のため適用していない。
- rate limit後に carbon-executor から opus-executor へ切り替え、2026-12-16T23:49:18.921Z に再開

## 4. 進め方と型の適用

`rulebook`・`recipe`・`sample` は plan で `_MISSING_` のため適用せず、既存の対象成果物を基準に該当箇所を直した。plan が指摘を実装・schema・ほかの正本に照らすよう求めているため、宣言された文書に加えて、`cli` の `src/exec`、`exec-result-frontmatter.schema.yaml`、human finalize のレシピとテンプレート、関連するガイド類、過去の差し戻しの実行記録を読み取り専用で確かめた。 統合の内訳は次のとおり。result への一元化に関する記述は「基本方針」の先頭の項目にまとめた。プレースホルダや未確認項目を残して承認しない記述は、判定基準の表の result 記録の行に集約した。Frontmatter の表の `plan_ref` の行と必須の列は、schema が検証するため参照に置き換えた。 指摘外では 2 点を直した。Frontmatter の表の `status` の行は、`exec complete` と `exec block` が result の `status` を更新しない実装に合わせた。「禁止事項」には、確定対象を task ID や過去の plan から推測しない項目を、レシピを根拠に加えた。「基本方針」の承認の条件も同じレシピに基づく。 F012 は、差し戻した human タスクをどのイベントで終えるかの規範がないため未解消である。F016 は、差し戻し後に result を作り直すかの規範がないため未解消である。次のアクションは、申し送りに示した選択肢からの判断である。F017 は、指摘が指す `_TODO_` が禁止事項を説明するインラインコードで誤検出に近いが、F005 の重複の統合でその行を削除したため解消した。
