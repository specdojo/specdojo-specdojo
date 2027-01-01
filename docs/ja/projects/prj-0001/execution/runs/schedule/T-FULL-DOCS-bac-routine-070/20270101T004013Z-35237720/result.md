---
specdojo:
  id: prj-0001:xer-t-full-docs-bac-routine-070-20270101t004013z-35237720
  type: exec-result
  task_id: T-FULL-DOCS-bac-routine-070
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-bac-routine-070/20270101T004013Z-35237720/plan.md
  started_at: "2027-01-01T00:40:26.766Z"
  completed_at: "2027-01-01T00:46:48.794Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-routine.md
---

# Edit Result

## 1. 実施内容

- `bac-routine.md` の grade 指摘のうち、F001〜F010 と F012〜F020 を直した（major の F006 を含む）。
- major の F021（未解決の `_TODO_` と `_ASSUMPTION_` が残る）は、判断が要る指摘として残した。役割分担は PO が本書の承認時に決める事項で、未試行の事実は受入テスト設計後の試行で解消するためである。
- minor の F011（分量）は未解消の見込みである。冒頭段落、判定の言い直し、実装対応表は削ったが、指摘に応じたケースと前提の追記がある。字数は再計測していない。
- runner が `cli` で実行した検査のうち、対象となった `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` は passed だった。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-routine.md`: grade 指摘に応じて受入条件のケースと前提を追記・修正した。主な変更は次のとおり。C-07 は PM が名簿と照合する条件にし、自動化がないことを「メモ / 将来課題」に記した。C-18 は再開が失敗し、後続の自動実行を続ける場合とした。C-19〜C-21 は `task.steps` を持たないジョブに限った。C-26 は定期実行の結果を、延期の通知ならスキップ、ほかの異常終了なら失敗とした。BAC-02 の判定方法に引き継ぎの行を足した。再開を承認する「利用者」は PM にした。冒頭段落と判定の言い直しを削り、2.9 節の実装ファイル対応表は `sysd-job-execution` と `sysd-index` の参照に置き換えた（見出し名は維持）。

## 3. 申し送り

- 判断が要る指摘 F021 (major): 役割分担の `_ASSUMPTION_` は PO が本書の承認時に決める事項のため、削除も確定もしていない。『本書の条件は試行していない』の `_TODO_` は、受入テスト設計後の試行で解消する事実のため残した。次の行動: PO が PM・OPS・QE の分担を決める。
- F011 (minor) は未解消の見込み: 冒頭段落、判定の言い直し、実装対応表を削ったが、指摘に応じたケースと前提の追記があるため、sample の 1.5 倍以内には収めていない（字数は再計測していない）。必要な内容は削らなかった。
- F004・F020: 再開を承認する『利用者』は、[[bps-routine-register-schedule-cycle|定期起点の PDCA 運転]] の `S-05`・`E-03` が再開を PM の判断としていることに合わせて PM にした。別の人を意図していた場合は PO・PM の確認が要る。
- F006・F014: C-07 は PM が名簿と照合する条件にした。`src/job/definition.ts` は定義の検証で名簿を読まないことを確認した。自動化は本書の『メモ / 将来課題』に登録簿の候補（未起票）として記した。
- F012: 2.9 節の実装ファイル対応表を削り、`sysd-job-execution` と `sysd-index` の参照に置き換えた（見出し名は維持）。ほかの文書は変えていないため、シナリオ別の対応が必要なら `sysd-job-execution` かトレーサビリティへの追記を別の項目で行う。
- F016: C-26 の定期実行の結果は、`src/routine/routine.ts` の終了通知の扱いに合わせ、延期の通知ならスキップ、ほかの異常終了なら失敗とした。利用上限が全ての要求経路で延期の通知になるかは確認していない。
- F018: BAC-02 の判定方法に引き継ぎの行を足した。F005: C-19〜C-21 は `task.steps` を持たないジョブに限った。F013: C-18 は再開の失敗とし、後続の自動実行を続けることを `src/exec/run/lifecycle-commands.ts` で確認した。
- 進め方と型の適用: rulebook・recipe・sample を読み、template は読んでいない。既存の章構成を維持した。指摘の照合のため、STSD、Job 定義標準、routine 運用ガイド、`sysd-job-execution`、実装の該当箇所も読み取り専用で参照した。`_CONTEXT_` は対象文書にない。
- 型の気づき 1: 文書 `specdojo:bac-rulebook`、箇所『メモ / 将来課題』の記述ガイド。確認・追記作業に `_TODO_` を付けるよう求める一方、採点の `vp-qe-config-validity` は残る `_TODO_` を major にするため、未試行の事実を書くと指摘になる。案: 受入の試行が未実施であることの書き方（ラベルを付けない）を rulebook に定めるか、採点側でメモの章の目印の扱いを定める。
- 型の気づき 2: 文書 `specdojo:bac-sample`、箇所は全体（分量の指標の基準）。sample は 3 シナリオで、8 シナリオの受入対象では必要なケースを書くと上限を超える。案: 分量の指標をシナリオ当たりで測るか、シナリオの多い sample を基準に加える。
- 適用外の検証: `npm run validate:history-links`（変更は cli の成果物 1 件だけで、個票・plan・result は変更していない）
- 適用外の検証: `npm run validate:catalog`（変更は cli リポジトリの docs/ja/product/ 配下だけである）

## 4. 進め方と型の適用

rulebook・recipe・sample を読み、template は読んでいない。既存の章構成を維持し、指摘に対応する箇所を直した。指摘の照合のため、STSD、Job 定義標準、routine 運用ガイド、`sysd-job-execution`、実装の該当箇所も読み取り専用で参照した。対象文書に `_CONTEXT_` はない。未解消は次の 2 件である。F021 は役割分担の決定が必要なため残し、次の行動は PO が PM・OPS・QE の分担を決めることである。F011 は必要な内容を削らなかったため、sample の 1.5 倍以内には収めていない。
