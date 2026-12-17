---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-7zwj-20261217t025951z-e6aa34ec
  type: exec-result
  task_id: T-DOC-GRADE-1216-7ZWJ
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-7ZWJ/20261217T025951Z-e6aa34ec/plan.md
  started_at: "2026-12-17T03:00:03.937Z"
  completed_at: "2026-12-17T03:09:35.455Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/exec-config-guide.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/specdojo/guides/exec-config-guide.md` の採点の指摘 20 件のうち、executor は 19 件（major 7 件を含む）を本文に反映しました。F008 は文書の分割の判断が要るため申し送りにしています。
- F001〜F004 は、保護対象の除外一覧、skill を配る provider、scaffold 後の案内、provider ごとの配布物の記述を実装（`src/`）に合わせました。
- F005〜F007 の重複は、設定例・権限の言い直し・evidence のファイル一覧表を削って参照に置き換えました。
- F009 と F016 は検証結果の判定を独立した節と 2 つの表に整理し、F011 は変更手順に検証コマンド、合格の条件、失敗時に直すところを追記しました。F009 の文書分割は判断が要る指摘として申し送ります。
- executor の記録では、対象ファイルの Prettier による整形と書式確認は通っています。親 runner では `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema` が通り、ほかの親検証は変更の種類により適用外でした。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 採点の指摘を反映しました。保護対象の除外一覧、配布する provider と配布物、scaffold 後の案内を実装に合わせ、重複した設定例や表を参照に置き換えました。検証結果の判定は節と表に分け、変更手順に検証の方法を足し、Antigravity の章に番号を付け、exec-defaults の章を小見出しに分け、用語をそろえました。既存の見出しの名前は変えていませんが、章番号は変わりました。

## 3. 申し送り

- 判断が要る指摘 F008: 「親 runner が実行する設定と Git 状態の変更ガード」に、SpecDojo 本体の開発者向けのテスト規約（Vitest の共通 setup、`SPECDOJO_PROJECT` の除去、Git 起動の AST 検査、fixture の identity）が残っている。prj-0001 の plan は文書の分割と新しい文書の追加を認めておらず、参照先の候補 `sysd-cross-cutting-policy` の scp-GIT-004 には `SPECDOJO_PROJECT` の除去と AST 検査の判定の詳細がないため、参照への置き換えもしなかった。選択肢: (1) scp-GIT-004 へ不足分を足してからガイドを参照にする、(2) 開発者向けの文書を新しく作って移す、(3) 今のまま残す。
- 判断が要る指摘 F009: 検証結果の機械判定の仕様は、節を分けて表にしたが、ガイドの中に残した。別文書にする場合は、`specdojo:exec-operation-guide` と `specdojo:plan-result-lifecycle-guide` の参照も変える必要がある。選択肢: (1) 「evidence とログの引き渡し方針」の下に置き続ける、(2) 「evidence と検証判定の仕様」の文書へ分ける。
- F007 の正本は `specdojo:exec-operation-guide` の「executor / reporter pipelineの実行と復旧」の表とした。この表には `parent-validation-attempt-&lt;n&gt;-&lt;id&gt;.log` の行がないため、ガイド側に 1 文で残した。運用ガイドの表へ行を足せば、その 1 文も参照にできる。
- 章の組み替え: `run.register_execution` と `run.register_post_review` は、ほかの文書が「register の難易度別振り分け」を参照しているため同じ節の中に残した。`pipeline.post_integration` の説明は「evidence とログの引き渡し方針」から、新しい小見出し「統合と result の作成の設定」へ移した。既存の見出しの名前は変えていないが、章番号は変わった。
- `sysd-github-copilot-agent-settings` には、review agent が result を更新するという記述が残っている。単一 agent フローに限るかの確認が要る。対象外の文書なので変えていない。
- 検証表の根拠は src/exec/reporter.ts と src/exec/reporter-validation-applicability.ts である。元の本文になかった点として、review では `not_run` と `not_applicable` を block の理由にしないこと、仮の `test` script と schema 検査を飛ばす印のある YAML の扱いを足した。
- 「変更手順」に載せたコマンドのうち `npx specdojo-docs-lint yaml-schema` の形と `specdojo build --only schedule --force` は実行していない。前者は sandbox で承認が要り、同じ検査を cli の npm script で流して確かめた。後者は track を書き換えるため流さず、`--dry-run` だけを流した。
- 作業用の tmp/rewrite.py（project の worktree）は、削除のコマンドに承認が要るため残っている。commit の対象外であり、不要なので消してよい。
- 適用外の検証: `specdojo catalog validate`（変更が docs/ja/projects/ 配下に及ばない）
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）

## 4. 進め方と型の適用

plan の参照ファイル欄では rulebook、recipe、sample はいずれも `_MISSING_` で、既存の対象成果物を基準に指摘の箇所を直す方針でした。executor は実装（`src/exec/agent-protected-config.ts`、`src/shared/provider-scaffold.ts`、`src/exec/reporter.ts`、`src/exec/reporter-validation-applicability.ts`）を根拠に記述を合わせたと報告しています。 指摘ごとの扱いは次のとおりです。 - F001: 保護対象から除外する生成物の一覧を実装に合わせ、Git の判定に失敗したときは `.specdojo/doc-index.json` だけを除外すると直しました。 - F002・F003・F004: skill を配る 5 provider、scaffold 後の案内 3 点、Copilot・Codex・Antigravity の配布物を実装に合わせました。 - F005・F006・F007: codex の設定例、claude の権限の言い直し、evidence のファイル一覧表を削って参照にしました。F007 の正本は [[specdojo:exec-operation-guide]] の表とし、そこに無いログの行はガイド側に 1 文で残しました。 - F009・F016: 検証結果の判定を独立した節にし、executor の記録ごとの判定と適用外の条件を 2 つの表にしました。F009 の別文書化は行わず申し送ります。 - F010・F013・F015: copilot の例に model の自動選択を足し、指名した agent の rate limit の扱いと、review で書き込みを許す理由の条件を直しました。 - F011: 変更手順に検証コマンド、合格の条件、失敗時に直すところを足しました。 - F014・F018: Antigravity の章に番号を付け、exec-defaults の章を設定の単位で小見出しに分けました。 - F017・F019・F020: 理由の接続を分け、読む章の案内に exec-defaults を足し、親検証と agent の用語をそろえました。 - F012: 上の修正をまとめて解消としました。 - F008: 未解消です。文書の分割や新規作成が plan で認められておらず、参照先の候補にも必要な詳細がないため、判断が要る指摘として申し送ります。
