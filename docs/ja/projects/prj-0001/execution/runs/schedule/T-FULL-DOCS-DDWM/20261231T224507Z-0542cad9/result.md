---
specdojo:
  id: prj-0001:xer-t-full-docs-ddwm-20261231t224507z-0542cad9
  type: exec-result
  task_id: T-FULL-DOCS-DDWM
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-DDWM/20261231T224507Z-0542cad9/plan.md
  started_at: "2026-12-31T22:45:20.413Z"
  completed_at: "2026-12-31T22:51:52.412Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/040-system-design/sysd-github-copilot-agent-settings.md
---

# Edit Result

## 1. 実施内容

- `sysd-github-copilot-agent-settings` の採点指摘 26 件を、実装と配布原本に照らして扱いました。24 件は直し、F007 と F017 は一部が残っています。
- major の F026 は `_ASSUMPTION_` を外し、制限の実文言が未観測である事実と切り分け手順に置き換えました。
- 重複した判断をまとめ、一部の表と YAML を正本への参照と短い文に置き換えました。本文は 12,009 字から約 11,100 字になりましたが、sample の約 2.1 倍で、F017 の上限は超えたままです。
- 判断が要る事項として、custom agent の自動呼び出しの扱い（F007）と、SpecDojo 本体で `disabled` を外す条件（F002、`_UNDECIDED_` のまま）が残っています。
- executor の Prettier と markdownlint、runner が実行した検査は成功しました。非適用と判定された検査は実行していません。

## 2. 変更ファイル

- `cli:docs/ja/product/040-system-design/sysd-github-copilot-agent-settings.md`: 利用者・対象外・採用理由、未決事項の影響と決め方、CLI 更新後の確かめ直しと同時に直す先、利用制限の判定のテスト、配布時の有効状態の注意、誤検出の切り分け、Windows の前提、shell の許可の実際の広さを補いました。`command_params`、`specdojo-orchestrator.md`、スニペットの member、custom agent への plan の渡し方、executor の呼称の記述を実態に合わせました。重複した判断は 1 か所にまとめ、パス別指示の表、frontmatter の表、検出条件の YAML は正本への参照と短い文に置き換えました。

## 3. 申し送り

- 判断が要る指摘（F007）: `.github/agents/copilot-*.md` の 4 定義に `disable-model-invocation` を指定して手動選択だけに限るか、自動呼び出しを許すか。決まりの意味を変えるため、本文には指定していない現状だけを書いた。
- 判断が要る指摘（F002）: SpecDojo 本体で Copilot の `disabled` を外す条件（確認する範囲、課金の上限、判断者）は `_UNDECIDED_` のまま残した。有効化を提案するときに登録簿へ起票して決める。今回は起票しておらず、既存の項目の有無も登録簿の索引では確かめていない（この worktree に `pjr-index.md` がないため）。
- 残る指摘（F017）: 本文は約 11,100 字で sample の約 2.1 倍あり、minor の上限 1.5 倍を超えたままである。見出しの名前を変えない指示のため、1 文ずつの agent 別の節（`copilot-edit-agent.md` など 4 節）は「エージェント一覧」へ統合していない。さらに減らすなら、この統合を認めるかを決める。
- 配布原本の変更案（F009・F018）: `templates/copilot/agent-members-snippet.yaml` の 2 member は `stage_role` がなく reporter もないため、`templates/init-agent-members.yaml` の 3 member にそろえるかを決める。`templates/copilot/exec-defaults-snippet.yaml` には `--model auto` を足す。どちらも対象外のため変えていない。
- 保護された設定の変更案（F010・F022）: `.github/agents/copilot-*.md` の 4 定義は、禁止する状態遷移に reopen がなく、plan の渡し方が「標準入力」のままである。reopen を足し、「渡された plan」に改める。
- テストの追加案（F019）: `tests/src/exec/limit.test.ts` に、`premium request` の文言が `quota_exhausted` になる Copilot のケースがない。
- 採用理由（F001・F004・F020）は、プロジェクト概要の前提条件（特定の生成 AI 製品に過度に依存しない）、親設計の provider の差し替え、利用制限時の候補の切り替えを根拠にした。Copilot を採用した当時の決定の記録は、参照した資料では確認していないため、PO の確認を勧める。
- 方針の補足: 根拠の照合のため、plan が宣言した `src/exec/agent-config.ts` のほかに、指摘が名指しする配布原本・agent 定義・`src/exec/limit.ts`・関連テストと、exec設定ガイド・exec運用ガイドなどの参照先の文書も読み取り専用で確認した。
- 型の気づき: なし
- 適用外の検証: `specdojo catalog validate`（変更は cli リポジトリの docs/ja/product/ だけで、docs/ja/projects/ 配下を変更していないため）
- 適用外の検証: `npm run validate:history-links`（plan・result・個票などの履歴蓄積ファイルを変更していないため）

## 4. 進め方と型の適用

指摘は実装と配布原本に照らしてから直しました。plan が宣言した `src/exec/agent-config.ts` に加え、指摘が名指しする配布原本、agent 定義、`src/exec/limit.ts`、関連テストと、exec設定ガイドや exec運用ガイドなどの参照先も読み取り専用で確認しています。決まりの意味を変える必要がある点は直さず、申し送りにしました。F007 は、4 定義が `disable-model-invocation` を指定していない現状だけを本文に書いています。F017 は、見出しの名前を変えない指示があるため、agent 別の節の統合を見送りました。配布原本のスニペットと `.github/agents/copilot-*.md` は変えず、変更案を申し送りに残しています。採用理由（F001・F004・F020）は、プロジェクト概要の前提条件、親設計の provider の差し替え、利用制限時の候補の切り替えを根拠にしました。
