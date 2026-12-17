---
specdojo:
  id: prj-0001:xrr-t-doc-grade-1216-c5dr-20261217t000508z-af28b564
  type: exec-result
  task_id: T-DOC-GRADE-1216-C5DR
  mode: review
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-C5DR/20261217T000508Z-af28b564/plan.md
  started_at: "2026-12-17T00:05:20.055Z"
  completed_at: "2026-12-17T00:08:08.189Z"
  agent: opus-review-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/schema-versioning-standard.md
---

# Review Result

## 1. 評価結果の確認

評価結果は最新です。`npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/standards/schema-versioning-standard.md` に `--changed-only` を付けた確認と、`--dependency-changed` を付けた確認は、どちらも出力がありませんでした。この 2 つは判断の直前にも再実行し、同じ結果でした。`--incomplete` を付けた確認も出力がなく、評価パイプラインは完了しています。grade の `verdict` は `pass`、`score` は 97、finding は blocker 0 件、major 0 件、minor 4 件、note 0 件です（`graded_at`: 2026-12-17T00:05:05.781Z、`graded_by`: opus-review-executor）。

## 2. 判断根拠

- 評価結果は `content_hash` が一致して最新であり、`done_criteria` は 4 件中 4 件が満たされています。
- 直す前の版（配布物。前回の採点の `content_hash` と一致）と比べた結果、直した箇所は notice の schema、update、doctor、YAML と frontmatter の検査の実装、record-event-versioning-guide、docs-structure-guide と合っていました。決まりの意味の変更と、情報の欠落は見つかっていません。
- 前段の evidence では、変更は対象文書 1 件だけで、適用された検査はすべて passed でした。この review の実行でも成果物の変更はありません。runner が実行した検査は、適用されたものがすべて passed です（`lint:md:changed` と `lint:fm:changed` は project と cli、`validate:schema` は cli）。そのほかは変更の種類により非適用です。
- 残る指摘は、直し漏れが F001・F002・F003、判断が要るものが F004 と前回の F004・F012 の残りで、誤検出はありません。今回の 4 件はいずれも minor で、`done_criteria` の判定は満たされているため、このタスクの完了を妨げません。
- 確認できなかった範囲は、cli リポジトリの Git 履歴です（`git -C` に承認が必要なため）。差分は配布物との比較で確かめ、変更範囲は前段の evidence で確かめました。executor は検査を再実行していません。上記の範囲を除いて完了条件の照合はできているため、verdict は `complete-with-findings` とします。

## 3. 未充足事項・改善指示

- 直し漏れ（F001、minor）: `remark-md-content` の `schemas` は、一致した glob の schema をすべて適用します（`remark-md-content.ts` で確認）。併存期間は本文構成の側で `v1` と `v2` の glob を重ねないことを、「`$schema` の参照の書き替え」に追記してください。
- 直し漏れ（F002、minor）: SpecDojo 本体の書き替え対象に、`schemas/v1` を参照する Markdown（`docs/ja/specdojo/`、`docs/en/`、`.github/instructions/`）と `tests/` を追加してください。
- 直し漏れ（F003、minor）: 互換の確かめ方に、確かめるリポジトリを明記し、記録を持つリポジトリでの `specdojo exec validate --records-only` を追加してください。project 側の `package.json` には `validate:schema` がないため、そこで使うコマンドも決めて記載してください。
- 判断が要る（F004、minor）: 移行が不要な project にも、お知らせが当てはまり続けます。record-event-versioning-guide は、移し終えた project には当てはまらない形にすると定めていますが、今の条件ではファイルの中の版を判定できません。選択肢は、(1) 対象 0 件を確かめて閉じる手順を `steps` に書く、(2) 移行後の project には当てはまらない条件を作れるようにする、の 2 つです。
- 判断が要る（前回の F004・F012 の残り）: `enum` に値を追加するときの「読み手」に、古い版の CLI を含めるかが未決です。選択肢は、(1) 含めて、イベント以外の `enum` の追加は `v2` に上げる、(2) 同じ版に同梱した検査・生成だけを読み手とし、古い CLI への影響は CHANGELOG の「移行の注意」で知らせる、の 2 つです。
- `v2` を出すまでに決める 3 項目は、本文の「運用・見直しルール」に `_UNDECIDED_` として残っています。内容は、Markdown の文書ごとの版の宣言と schema の選択、CLI が直書きのパスで読む schema の読み分け、`doctor` による `v1` の参照の検出です。

## 4. approach に応じた確認

fully-guided の確認を行いました。対象文書の rulebook、recipe、sample は `_MISSING_` で、カタログの `rulebook` は not-needed です。型の欠落の扱いは前段の result に記録されています。磨き込みについては、直す前の版との比較と、実装・関連する正本との照合で、直した箇所の整合を確認しました。残る finding は minor で、完了を妨げないと判断しました。

## 5. decision

- verdict: complete-with-findings
