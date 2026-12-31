---
specdojo:
  id: prj-0001:xer-t-full-docs-crfz-20261231t204553z-ec65d5bc
  type: exec-result
  task_id: T-FULL-DOCS-CRFZ
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-CRFZ/20261231T204553Z-ec65d5bc/plan.md
  started_at: "2026-12-31T20:46:06.694Z"
  completed_at: "2026-12-31T20:52:52.647Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/bes-routine-due.md
---

# Edit Result

## 1. 実施内容

- 業務イベント仕様「定期実行の期限到来」（`bes-routine-due`）を下書きしました。`status` は `draft` です。
- 期限到来の単位、発生時点、発生条件、cron と interval の基準、取りこぼし・busy・lease の数え方、事実データと相関の確認例を記述しました。
- 親 runner の検査では、適用された Markdown、frontmatter、mermaid、d2、schema の各検査が通りました。変更種別により適用外の検査はスキップされています。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/bes-routine-due.md`: 定期実行定義に定めた時期が来たという事実を定義する業務イベント仕様の下書きです。対象は、経過時間（interval）または暦上の予定時刻（cron）を持つ定義の一括判定です。発生条件、基準の違い、取りこぼし・busy・lease の数え方、事実データと相関の確認例を記述し、未決事項は `_ASSUMPTION_` と `_UNDECIDED_` で示しました。

## 3. 申し送り

- 進め方と型の適用: `bes-rulebook`、`bes-recipe`、`bes-sample`、`bes-template` を適用した。外部調査と新しい提案値はない。`_CONTEXT_` の指示は成果物になかった。
- 根拠: `bes-index`、`cdfd-routine`、`stsd-routine-run`、`bdd-routine-definition`、`bps-routine-required`、`bps-routine-register-schedule-cycle`、`cli:src/routine/definition.ts`、`cli:src/routine/routine.ts`、`cli:src/routine/sync.ts`。テストは実行していない。
- PO の承認待ち（`_ASSUMPTION_`）: 発生時点は予定時刻ではなく、lock 取得後の実行機会の判定で初めて期限到来として選ばれた時点とした。
- PM の判断待ち（`_UNDECIDED_`）: interval の実行機会は、busy の流し直しや lease の取り直しで予定時刻が変わり、履歴だけでは同じ回と対応付けられない。実行機会の識別情報を追加するかを決める。
- CDFD の未決事項を引き継ぎ（`_UNDECIDED_`）: 定時の起動元が外部スケジューラか Orchestrator か。
- `bes-index` の後続改訂（対象外のため未編集）: 「個別仕様への詳細化」と「未決事項」の `bes-routine-due` の記述に、作成した本書へのリンクと状況を反映する。`bps-routine-register-schedule-cycle` の `depends_on` の改訂も同じ未決事項に残っている。
- 型の気づき: `specdojo:bes-rulebook`（「ファイル命名・ID規則」と「本文要件」の導入）と `specdojo:bes-template`（導入）は、BES が業務イベント一覧の行に対応することを前提にしている。本件のように一覧が意図して対象外にしたプロセス領域内部の出来事では、書き方が定まらない。直し方の案: 一覧に対応行がない場合は、対象外とする理由と、混同しやすい一覧の行を導入に書くことを認める。

## 4. 進め方と型の適用

進め方は draft です。`bes-rulebook`、`bes-recipe`、`bes-sample`、`bes-template` を適用しました。根拠は `bes-index`、`cdfd-routine`、`stsd-routine-run`、`bdd-routine-definition`、`bps-routine-required`、`bps-routine-register-schedule-cycle` と、実装の `cli:src/routine/definition.ts`、`cli:src/routine/routine.ts`、`cli:src/routine/sync.ts` です。テストは実行していません。外部調査と新しい提案値はありません。成果物に `_CONTEXT_` の指示はありませんでした。未決事項は、発生時点の扱い（PO の承認待ち）、interval の実行機会を対応付ける識別情報を追加するか（PM の判断待ち）、定時の起動元が外部スケジューラか Orchestrator か（CDFD から引き継ぎ）です。
