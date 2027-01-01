---
specdojo:
  id: prj-0001:xer-t-full-docs-5b01-20270101t001745z-19074c1d
  type: exec-result
  task_id: T-FULL-DOCS-5B01
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-5B01/20270101T001745Z-19074c1d/plan.md
  started_at: "2027-01-01T00:17:59.285Z"
  completed_at: "2027-01-01T00:28:34.324Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-register-lifecycle.md
---

# Edit Result

## 1. 実施内容

- 業務受入条件（登録簿ライフサイクル）に対する採点の指摘 F001〜F014 について、executor はすべて対応したと報告している。F002 は BPS の根拠を併記して対応した。
- `status` は `draft` のままである。
- 本文の大きさは executor の手元の概算で約 7,106 字（sample の約 1.50 倍）で、修正前の 7,419 字（1.56 倍）から減った。
- runner の検証のうち、適用された `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` は成功した。テストは実行していない。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-register-lifecycle.md`: AC-01・AC-02 に対応するシナリオ ID を示し、対応するシナリオのない AC-04 を根拠から外した。BAC-06 の根拠に BPS を併記し、`handoff` の受け取りのケース C-23 を加え、C-13〜C-15 に対象 type を書いた。BAC-02 を C-24・C-25 のケースに分け、BAC-05 と BAC-07 に確認時点と観測先を書き、C-18 に警告が出る前提と対象 type を書いた。役割の表に `PM` と項目 owner を加え、確認と承認の関係を示した。重複した判定の原則を削り、根拠の列挙・表示名・実装のパスを短くした。実装との対応に `tests/src/orchestrator/inbox-triage.test.ts` の照合結果を載せ、凡例に前提の確認は問わないことを加えた。待機中への再開で理由を指定できない不足を `M-01` の未決の行に含め、`_TODO_` の「受入の試行」の行を削った。

## 3. 申し送り

- 判断が要る指摘: AC-04（未達 ID・是正内容・期限・再判定結果の記録）を確かめるシナリオがないため、根拠から外した。登録簿の受入で AC-04 を扱う必要があるかは `BA`・`PO` が判断する。
- `stsd-register-entry` を `bac-register-lifecycle` の依存として追跡するには、成果物カタログ `dct-business-acceptance-criteria.yaml` の `depends_on` に追加し、そのうえで `based_on` に加える（本タスクでは変更していない）。
- 受入の試行は未実施。代表試行の条件（[[prj-0001:prj-success-criteria-and-acceptance-criteria|成功基準と受入条件]] の「例外条件と未解決事項」）が決まった後に、ケースごとの結果を記録する。本文の `_TODO_` の行は削ったため、追跡が必要なら登録簿へ起票する。
- 型の気づき: `specdojo:bac-rulebook` の「本文要件」と `specdojo:bac-sample` には、実装との対応を書く章がない。本書のように実装との照合を載せると、sample を基準にした大きさの指標を超えやすい。直し方の案は、rulebook にこの章を置けるかを定め、置く場合は大きさの測り方か sample に反映すること。
- 適用外の検証: `specdojo catalog validate`（変更は cli リポジトリの product 文書だけで、`docs/ja/projects/` 配下の成果物は変えていない。）

## 4. 進め方と型の適用

指摘ごとの扱いは次のとおり。 - F001: AC-01・AC-02 はシナリオ ID と対応づけた。AC-04 は当たるシナリオがないため根拠から外した。登録簿の受入で AC-04 を扱う必要があるかは、`BA`・`PO` の判断が次のアクションである。 - F002: BAC-06 の根拠に、必須プロセスの `S-04`・`S-05` と対応・調査の `S-04` を併記した。`stsd-register-entry` は `depends_on` の範囲外のため `based_on` に加えていない。追跡するには、成果物カタログの `depends_on` への追加が先に必要である。 - F003〜F005、F009、F010、F012、F013: 指摘に沿って、ケース、役割、確認時点と観測先、凡例、未決の行を補った。 - F006・F007: 重複した記述を削り、参照の書き方を短くした。 - F008: `tests/src/orchestrator/inbox-triage.test.ts` を読んで照合した。テストは実行していない。 - F011: `src/register/owner-mismatch.ts` を確認して、警告が出る前提を書いた。 - F014: `_TODO_` の「受入の試行」の行を削った。試行の確認と承認は役割の表に残した。受入の試行は未実施で、追跡が必要な場合は登録簿への起票が次のアクションである。
