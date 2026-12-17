---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-r4pr-20261217t033657z-b17eb4f4
  type: exec-result
  task_id: T-DOC-GRADE-1216-R4PR
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-R4PR/20261217T033657Z-b17eb4f4/plan.md
  started_at: "2026-12-17T03:37:10.542Z"
  completed_at: "2026-12-17T03:41:24.560Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/kata-guide.md
---

# Edit Result

## 1. 実施内容

- 型の活用ガイド（`cli:docs/ja/specdojo/guides/kata-guide.md`）の採点指摘を直した。対応したのは F001〜F005、F007〜F009、F011〜F015。
- F006（Slidev の検証章の分割）は文書を分割せず、判断が要る指摘として申し送った。
- F010 は指摘の前提が誤りのため直していない。`vp-ux-user-flow` は `grade_targets` が `deliverable` のみで、kata は対象外である。
- executor の整形と markdownlint は成功した。runner の検証は、適用された検査がすべて成功し、ほかは変更内容により非適用となった。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/kata-guide.md`: 型を作る進め方の段落を書き直し、詳細を command-reference と exec-operation-guide への参照にした（F001・F003・F012・F013）。宣言欄から rulebook を削除した（F002）。重複する説明を参照に置き換えた（F004・F005）。レビューの起動設定に `mode: edit`、phase の例、参照先を追記した（F007・F009）。R4 の確かめは、`handoff` に 1 主張 1 項目で書き、申し送りに載る形にした（F008）。このほか、文書で分かることの範囲、文末、「型」と kata の表記の指摘（F011・F014・F015）を直した。

## 3. 申し送り

- 判断が要る指摘（F006）: `Slidev の kata を検証する` 章は型の使い分けと作成条件から独立しているが、本タスクでは文書を分割しない。選択肢は、(a) 本ガイドに残す、(b) Slidev 検証の独立した guide へ分ける。分ける場合は command-reference の参照 2 か所と `cli:src/shared/slidev-scaffold.ts` の案内文の参照先も更新する。
- F010 は未修正: `cli:docs/ja/specdojo/defaults/pm-review-viewpoints.yaml` の `vp-ux-user-flow` は `grade_targets: [deliverable]` で kata を対象にしないため、観点の表に無いのは正しい。grade の指摘の前提が誤り。
- prj-0001 の `sch-strategy-kata-review-all.yaml`（`sch-strategy-kata-review-calibration.yaml` も要確認）の R4 の `description` は「主張ごとの確かめの表を result の実施内容に書き」のままで、直した kata-guide（`handoff` の 1 主張 1 項目、申し送りに掲載）と食い違う。runner は実施内容に自由な表を描けないため、strategy 側の更新が必要。
- R4 の主張数と指摘数の合計が executor の `handoff` の上限 100 件を超える場合の扱いは、kata-guide に定めていない。まとめ方を決めるか、上限内に収める運用にするかの判断が要る。
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md` は `--source` に書ける形の参照先を kata-guide としているが、形式の説明は command-reference の `register` へ移した（kata-guide からは 1 段の参照でたどれる）。参照先を command-reference に直すとよい。
- 見出し名は変えていないため、ほかの文書の参照元の更新は不要。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- 適用外の検証: `specdojo catalog validate`（変更は cli リポジトリの guide だけで、docs/ja/projects/ 配下を変更していない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2026-12-17T03:38:29.390Z に再開

## 4. 進め方と型の適用

plan の rulebook・recipe・sample は `_MISSING_` のため、guide-authoring-standard と実装・schema・コマンドリファレンスを基準にした。重複は参照への置き換えで解消した。ただし F004 のうち、Slidev の対象 glob、別名の追加先 3 か所、override の順序と規則を外す理由は、command-reference が本ガイドに委ねているため残した。F006 は plan が文書の分割を認めていないため申し送った。F010 は `cli:docs/ja/specdojo/defaults/pm-review-viewpoints.yaml` の定義に照らし、指摘が誤りと判断して直していない。見出し名は変えていないため、ほかの文書の参照元の更新は不要。
